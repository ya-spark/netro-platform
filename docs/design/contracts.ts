/**
 * Draft of the interfaces every NetroBots plugin builds on.
 * It explains the design in CORE.md, and moves to netrobot/packages/contracts
 * when spec 056 is built.
 *
 * Rules that hold for every interface here:
 * - Every call is asynchronous, and passes only plain data that can be sent
 *   between processes. A plugin cannot tell which process it runs in.
 * - Every call carries a Scope made by the core. A plugin can pass it on, but
 *   cannot create one or widen it.
 * - Optional features are named in `features()`, so callers check first.
 */

// ---------------------------------------------------------------- basics

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Id = string;
/** ISO 8601, in UTC. */
export type Time = string;

export interface Page<T> {
  items: T[];
  next?: string;
}

/** Who a call is for. The core issues it and checks it on every call. */
export interface Scope {
  readonly token: string;
  readonly workspaceId: Id;
  readonly userId?: Id;
  readonly agentId?: Id;
  readonly jobId?: Id;
}

export type ErrorCode =
  | "not_found"
  | "invalid"
  | "not_allowed"
  | "needs_approval"
  | "unavailable"
  | "timeout"
  | "failed";

/** The only error shape that crosses between plugins. */
export interface PluginError {
  code: ErrorCode;
  /** Safe to show to a user. Never holds a secret. */
  message: string;
  retry: boolean;
  /** With "needs_approval". Make the same call again once it is allowed. */
  approvalId?: Id;
}

// -------------------------------------------------------------- manifest

export type PluginType =
  | "accounts"
  | "agents"
  | "runtime"
  | "models"
  | "memory"
  | "gateways"
  | "tools"
  | "channels"
  | "automation"
  | "safety";

/** netrobots.plugin.json. The core reads it without running any plugin code. */
export interface Manifest {
  /** Such as "memory-simple". Never changes. */
  id: string;
  type: PluginType;
  name: string;
  description: string;
  author: { name: string; url?: string };
  version: string;
  /** NetroBots versions it works with, such as ">=1.2 <3". */
  netrobots: string;
  /** Major version of its type's interface, such as 1. */
  interface: number;
  /** The file to start. A tool plugin gives an MCP server instead. */
  entry: string | { mcp: { command: string; args?: string[] } | { url: string } };
  permissions: Permissions;
  /** JSON Schema. The core draws the settings form from it. */
  settings?: Json;
  /** Goes up by one each time the plugin stores its data differently. */
  dataVersion: number;
}

/** All refused unless listed here and accepted by the owner. */
export interface Permissions {
  /** Other plugin types it may call. */
  use?: PluginType[];
  /** Events it may receive. */
  events?: (keyof Events)[];
  /** Hosts it may reach, such as "gmail.googleapis.com". */
  network?: string[];
  /** Folders outside its own that it may read or change. */
  files?: { path: string; write: boolean }[];
  /** Programs it may run. */
  commands?: string[];
  /** May ask the core to change NetroBots itself, through `Core.manage`. */
  manage?: boolean;
}

// ------------------------------------------- what the core gives a plugin

export interface Core {
  readonly pluginId: string;
  settings(scope: Scope): Promise<Json>;
  /** One of this plugin's own secret settings. */
  secret(scope: Scope, name: string): Promise<string>;
  readonly store: Store;
  /** The plugin's own private folder. */
  readonly folder: string;
  /** Uploads and documents, kept by the core and passed on by id. */
  readonly files: Files;
  /** The active plugin of a type. Refused unless listed in `permissions.use`. */
  use<T extends PluginType>(type: T, pluginId?: string, signInId?: Id): Promise<Interfaces[T]>;
  readonly events: EventBus;
  /**
   * Asks the safety plugin, then runs the action or refuses it. The core already
   * does this around `Tools.call`, `Gateways.call` and `Channel.send`. A plugin
   * uses it for any other action with an effect outside NetroBots.
   */
  act<T extends Json>(scope: Scope, action: Action, run: () => Promise<T>): Promise<T>;
  /** Refused unless listed in `permissions.manage`. */
  readonly manage: Manage;
  /** Technical log. The activity history is written by the core alone. */
  log(level: "info" | "warn" | "error", message: string, data?: Json): void;
}

/** Changes to NetroBots itself, such as those the main assistant asks for. */
export interface Manage {
  plugins(scope: Scope): Promise<{ id: string; type: PluginType; version: string; state: PluginState }[]>;
  activity(scope: Scope, filter: ActivityFilter): Promise<Page<Activity>>;
  /**
   * The core decides whether the change goes ahead, follows the safety rules, or
   * waits for a click by the owner. The caller cannot choose, and is told which.
   */
  change(scope: Scope, change: Change): Promise<{ status: "done" } | { status: "waiting"; confirmationId: Id }>;
}

/** Keys and passwords are typed on a screen, and never appear in a change. */
export type Change =
  | { type: "plugin.add"; from: string }
  | { type: "plugin.replace"; pluginId: string; from: string }
  | { type: "plugin.delete"; pluginId: string }
  | { type: "plugin.settings"; pluginId: string; settings: Json }
  | { type: "agent.save"; agent: Omit<Agent, "id"> & { id?: Id } }
  | { type: "agent.delete"; agentId: Id }
  | { type: "schedule.save"; rule: Omit<Rule, "id"> & { id?: Id } }
  | { type: "schedule.pause"; ruleId: Id }
  | { type: "schedule.delete"; ruleId: Id }
  | { type: "permission.save"; rule: Omit<Permission, "id" | "madeBy" | "madeAt"> & { id?: Id } }
  | { type: "permission.delete"; ruleId: Id }
  | { type: "skill.save"; skill: Omit<Skill, "id"> & { id?: Id } }
  | { type: "skill.delete"; skillId: Id }
  | { type: "job.stop"; jobId: Id }
  /** Pause everything goes ahead at once. Resuming needs a click. */
  | { type: "everything.pause" }
  | { type: "everything.resume" };

export type ActivityFilter = {
  agentId?: Id;
  pluginId?: string;
  result?: Activity["result"];
  text?: string;
  since?: Time;
  until?: Time;
  after?: string;
};

/** One entry in the history. Written by the core, and never changed afterwards. */
export type Activity = {
  id: Id;
  at: Time;
  by: { type: "agent" | "user"; id: Id } | { type: "plugin"; id: string };
  /** The plugin that carried it out, when that is not who did it. */
  pluginId?: string;
  chatId?: Id;
  jobId?: Id;
  action: string;
  /** In plain words, with passwords and keys removed. */
  summary: string;
  result: "done" | "failed" | "refused";
  /** What allowed or refused it. `ruleText` is the wording at the time. */
  decidedBy: { ruleId: Id; ruleText: string } | { userId: Id } | "default" | "no answer";
};

/** Records the plugin owns. The core keeps plugins and workspaces apart. */
export interface Store {
  get(scope: Scope, collection: string, id: Id): Promise<Json | undefined>;
  put(scope: Scope, collection: string, id: Id, value: Json): Promise<void>;
  delete(scope: Scope, collection: string, id: Id): Promise<void>;
  find(scope: Scope, collection: string, query: Query): Promise<Page<{ id: Id; value: Json }>>;
}

export type FileInfo = { id: Id; name: string; type: string; bytes: number; madeBy: Id; at: Time };

export interface Files {
  save(scope: Scope, file: { name: string; type: string }, content: AsyncIterable<Uint8Array>): Promise<FileInfo>;
  info(scope: Scope, id: Id): Promise<FileInfo | undefined>;
  read(scope: Scope, id: Id): AsyncIterable<Uint8Array>;
  delete(scope: Scope, id: Id): Promise<void>;
}

export interface Query {
  where?: { field: string; is: "=" | "<" | ">" | "in"; value: Json }[];
  /** Full-text search over the collection. */
  text?: string;
  sort?: { field: string; descending?: boolean };
  limit?: number;
  after?: string;
}

export type Effect = "read" | "draft" | "change" | "send" | "post" | "spend" | "delete" | "run";

export interface Action {
  /** Such as "gmail.send". */
  name: string;
  effect: Effect;
  /** One line for the person who approves it. */
  summary: string;
  /** Exactly what will happen. Approval covers this content and nothing else. */
  details: Json;
  /** What a rule can be narrowed to, such as { recipient: ["sam@example.com"], account: ["work"] }. */
  targets: { [name: string]: string[] };
}

export interface EventBus {
  emit<K extends keyof Events>(scope: Scope, name: K, data: Events[K]): Promise<void>;
  on<K extends keyof Events>(
    name: K,
    handler: (scope: Scope, data: Events[K]) => Promise<void>,
  ): Promise<void>;
}

/** Things that have happened. An event never asks for anything. */
export interface Events {
  "message.received": { channelId: Id; chatId: Id; messageId: Id };
  "job.started": { jobId: Id; agentId: Id };
  "job.step": { jobId: Id; step: Step };
  "job.finished": { jobId: Id; status: JobStatus };
  "approval.requested": { approvalId: Id };
  /** The owner clicked, or the change ran out of time. */
  "change.answered": { confirmationId: Id; answer: "confirmed" | "refused" | "expired" };
  "approval.answered": { approvalId: Id; answer: "allow" | "deny" };
  "memory.saved": { memoryId: Id };
  "agent.changed": { agentId: Id };
  "permission.changed": { ruleId: Id };
  "automation.changed": { ruleId: Id };
  "skill.changed": { skillId: Id };
  "everything.paused": { paused: boolean };
  "plugin.changed": { pluginId: string; state: PluginState };
}

// ------------------------------------------- what every plugin provides

export type PluginState = "installed" | "starting" | "active" | "stopping" | "off" | "failed";

/** The entry file exports one of these. */
export interface Plugin<T extends PluginType = PluginType> {
  start(core: Core): Promise<Interfaces[T]>;
  /** Finish or hand back open work. The core stops waiting after a set time. */
  stop(): Promise<void>;
  /** One entry for each data version after the first. */
  migrations?: Migration[];
}

export interface Migration {
  to: number;
  up(store: Store, scope: Scope): Promise<void>;
  down(store: Store, scope: Scope): Promise<void>;
}

/** Every type of plugin has these, as well as its own calls. */
export interface Base {
  health(): Promise<{ ok: boolean; message?: string }>;
  /** Optional features this plugin supports. */
  features(): Promise<string[]>;
}

/** Types that hold data a replacement must take over. */
export interface Movable<Item extends Json> {
  /** In the type's standard format, not the plugin's own. */
  export(scope: Scope): AsyncIterable<Item>;
  /** Says what it could not take, before the old plugin is switched off. */
  import(scope: Scope, items: AsyncIterable<Item>): Promise<{ moved: number; left: LeftBehind[] }>;
}

export type LeftBehind = { id: Id; reason: string };

export interface Interfaces {
  accounts: Accounts;
  agents: Agents;
  runtime: Runtime;
  models: Models;
  memory: Memory;
  gateways: Gateways;
  tools: Tools;
  channels: Channel;
  automation: Automation;
  safety: Safety;
}

// -------------------------------------------------------------- accounts

export type User = { id: Id; name: string; role: "owner" | "admin" | "member" };
export type Workspace = { id: Id; name: string; ownerId: Id };

export interface Accounts extends Base, Movable<{ kind: "user" | "workspace"; value: Json }> {
  /** The core turns a successful sign-in into a session. */
  signIn(details: Json): Promise<{ user: User } | { refused: string; retryAfter?: number }>;
  /** What the sign-in page asks for. */
  signInForm(): Promise<Json>;
  user(id: Id): Promise<User | undefined>;
  workspaces(userId: Id): Promise<Workspace[]>;
  can(scope: Scope, what: "use" | "edit" | "manage", target: { type: string; id: Id }): Promise<boolean>;
}

// ---------------------------------------------------------------- agents

export type Agent = {
  id: Id;
  name: string;
  role: string;
  avatar?: string;
  instructions: string;
  model?: { pluginId: string; model: string };
  /** What it can reach. The safety plugin's rules say what it may do there. */
  gatewayIds: Id[];
  skillIds: Id[];
};

/** A folder with a SKILL.md file. It gives no permissions, and its scripts do not run in the MVP. */
export type Skill = {
  id: Id;
  name: string;
  description: string;
  /** The whole SKILL.md. */
  text: string;
  files: { path: string; fileId: Id }[];
  madeBy: "person" | "agent" | "community";
};
export type Template = Omit<Agent, "id"> & { templateId: string };

/** Skills stay in the shared folder, so only agents move when this plugin is replaced. */
export interface Agents extends Base, Movable<Agent> {
  list(scope: Scope): Promise<Agent[]>;
  get(scope: Scope, id: Id): Promise<Agent | undefined>;
  create(scope: Scope, from: { templateId: string } | Omit<Agent, "id">): Promise<Agent>;
  update(scope: Scope, id: Id, change: Partial<Omit<Agent, "id">>): Promise<Agent>;
  delete(scope: Scope, id: Id): Promise<void>;
  templates(scope: Scope): Promise<Template[]>;
  skills(scope: Scope): Promise<Skill[]>;
  saveSkill(scope: Scope, skill: Omit<Skill, "id"> & { id?: Id }): Promise<Skill>;
  deleteSkill(scope: Scope, id: Id): Promise<void>;
}

// --------------------------------------------------------------- runtime

export type JobStatus = "queued" | "running" | "waiting" | "paused" | "done" | "stopped" | "failed";
export type Chat = { id: Id; agentId: Id; title: string; updatedAt: Time };
export type Message = { id: Id; chatId: Id; from: "user" | "agent"; text: string; files?: Id[]; at: Time };

/** Shown in chat and live activity. */
export type Step =
  | { type: "text"; text: string }
  | { type: "tool"; action: string; reason: string; result?: Json }
  | { type: "waiting"; approvalId: Id }
  | { type: "question"; text: string }
  | { type: "error"; message: string };

/** A job started by an agent keeps its own agent's permissions. In the MVP it cannot start another. */
export type JobSource = { type: "person" | "agent" | "schedule" | "channel" | "app"; id: Id };

/** Each chat handles one message at a time. A new one waits, unless it redirects the job. */
export interface Runtime extends Base, Movable<{ kind: "chat" | "message"; value: Json }> {
  start(scope: Scope, job: { agentId: Id; chatId?: Id; text: string; files?: Id[]; from: JobSource }): Promise<{ jobId: Id }>;
  /** Live steps. Ends when the job does. */
  watch(scope: Scope, jobId: Id): AsyncIterable<Step>;
  redirect(scope: Scope, jobId: Id, text: string): Promise<void>;
  /** Holds the job before its next action. The core also refuses actions while everything is paused. */
  pause(scope: Scope, jobId: Id): Promise<void>;
  resume(scope: Scope, jobId: Id): Promise<void>;
  /** Returns once no further action can start. */
  stop(scope: Scope, jobId: Id): Promise<void>;
  status(scope: Scope, jobId: Id): Promise<JobStatus>;
  chats(scope: Scope, agentId: Id): Promise<Chat[]>;
  messages(scope: Scope, chatId: Id, after?: string): Promise<Page<Message>>;
  search(scope: Scope, text: string, after?: string): Promise<Page<Message>>;
}

// ---------------------------------------------------------------- models

export type ModelInfo = { id: string; name: string; local: boolean; tools: boolean; contextTokens: number };
export type ModelMessage = {
  role: "system" | "user" | "assistant" | "tool";
  text: string;
  files?: Id[];
  toolCalls?: ToolCall[];
  toolCallId?: string;
};
export type ToolCall = { id: string; name: string; input: Json };
export type ModelPart =
  | { type: "text"; text: string }
  | { type: "tool"; call: ToolCall }
  | { type: "end"; reason: "done" | "tool" | "length" | "refused"; inputTokens: number; outputTokens: number };

export interface Models extends Base {
  list(): Promise<ModelInfo[]>;
  run(
    scope: Scope,
    request: { model: string; messages: ModelMessage[]; tools: ToolInfo[]; maxTokens?: number },
  ): AsyncIterable<ModelPart>;
}

// ---------------------------------------------------------------- memory

export type MemoryItem = {
  id: Id;
  text: string;
  layer: "user" | "agent" | "team" | "project";
  ownerId: Id;
  /** Where it came from, such as a chat message. */
  source: { type: string; id: Id };
  /** The memory this one corrects. */
  corrects?: Id;
  sensitive: boolean;
  savedAt: Time;
};

export interface Memory extends Base, Movable<MemoryItem> {
  save(scope: Scope, item: Omit<MemoryItem, "id" | "savedAt">): Promise<MemoryItem>;
  /** Best match first. */
  recall(scope: Scope, about: string, limit: number): Promise<MemoryItem[]>;
  list(scope: Scope, filter: { layer?: MemoryItem["layer"]; after?: string }): Promise<Page<MemoryItem>>;
  update(scope: Scope, id: Id, text: string): Promise<MemoryItem>;
  delete(scope: Scope, id: Id): Promise<void>;
}

// ---------------------------------------------------- gateways and tools

/** With no `effect`, or one the tool only claims, the core treats it as needing a person. */
export type ToolInfo = { name: string; description: string; input: Json; effect?: Effect };
/** A sign-in belongs to one gateway, so two can use the same tool with different accounts. */
export type Gateway = { id: Id; name: string; tools: { pluginId: string; signInId?: Id }[] };

export interface Gateways extends Base, Movable<Gateway> {
  list(scope: Scope): Promise<Gateway[]>;
  save(scope: Scope, gateway: Omit<Gateway, "id"> & { id?: Id }): Promise<Gateway>;
  delete(scope: Scope, id: Id): Promise<void>;
  /** The tools behind this agent's gateways, without those it is never allowed to use. */
  toolsFor(scope: Scope): Promise<ToolInfo[]>;
  call(scope: Scope, tool: string, input: Json): Promise<Json>;
}

/**
 * Tool plugins are MCP servers. The core wraps each one in this interface, and runs
 * one copy for each sign-in, so a copy never sees another account.
 */
export interface Tools extends Base {
  list(): Promise<ToolInfo[]>;
  call(scope: Scope, tool: string, input: Json): Promise<Json>;
}

// -------------------------------------------------------------- channels

export type Incoming = { chatId: Id; senderId: Id; senderName: string; text: string; files: Id[]; at: Time };

export interface Channel extends Base {
  /** Messages waiting to be handled. The core checks the sender before any agent sees one. */
  incoming(): AsyncIterable<Incoming>;
  /** The key stops a repeated call from sending twice. */
  send(scope: Scope, chatId: Id, message: { text: string; files?: Id[]; approvalId?: Id }, key: string): Promise<void>;
}

// ------------------------------------------------------------ automation

export type Rule = {
  id: Id;
  name: string;
  on: { type: "time"; cron: string; timeZone: string } | { type: string; settings: Json };
  start: { type: "agent"; agentId: Id; text: string } | { type: "workflow"; workflowId: Id };
  paused: boolean;
};

export interface Automation extends Base, Movable<Rule> {
  list(scope: Scope): Promise<Rule[]>;
  save(scope: Scope, rule: Omit<Rule, "id"> & { id?: Id }): Promise<Rule>;
  delete(scope: Scope, id: Id): Promise<void>;
  history(scope: Scope, ruleId: Id): Promise<Page<{ at: Time; jobId?: Id; missed?: string }>>;
}

// ---------------------------------------------------------------- safety

export type Answer = "allow" | "ask" | "deny";

/** One rule on the Permissions screen. Allowing more always takes a click by a person. */
export type Permission = {
  id: Id;
  /** One agent, or every agent in the workspace. */
  agentId: Id | "every";
  /** Such as "gmail.send", or every action with an effect, such as { effect: "read" }. */
  action: string | { effect: Effect };
  /**
   * Empty means any target. Otherwise "allow" applies only if every target of the
   * action is listed, and "ask" and "deny" apply if any one of them is.
   */
  only: { [target: string]: string[] };
  answer: Answer;
  /** Who made it, and the request it came from, if any. */
  madeBy: Id;
  madeAt: Time;
  approvalId?: Id;
  /** After this, the rule no longer applies. */
  until?: Time;
};

/** Each decision names the rule it came from. With none, the default for the effect was used. */
export type Decision =
  | { answer: "allow"; ruleId?: Id }
  | { answer: "ask"; ruleId?: Id; approvalId: Id }
  | { answer: "deny"; ruleId?: Id; reason: string };

export type Approval = {
  id: Id;
  agentId: Id;
  jobId: Id;
  action: Action;
  askedAt: Time;
  /** Rules the person can choose to save, narrowest first. */
  suggested: Pick<Permission, "agentId" | "action" | "only">[];
};

/** Decides. The core enforces the decision, and denies if there is none. */
export interface Safety extends Base, Movable<Permission> {
  /** Asked again for every action, so a changed rule applies at once. */
  decide(scope: Scope, action: Action): Promise<Decision>;
  /** What `decide` would answer, without asking anyone. */
  preview(scope: Scope, action: Pick<Action, "name" | "effect" | "targets">): Promise<Answer>;
  waiting(scope: Scope): Promise<Approval[]>;
  rules(scope: Scope, agentId?: Id): Promise<Permission[]>;

  // Only the core makes these calls: for a signed-in person or their linked chat account, or for a change it has
  // accepted through `Core.manage`. An agent or plugin never makes them directly.
  /**
   * With `keep`, the answer is saved as a rule: "Allow always" or "Deny always". That,
   * and `edited`, are accepted only from the web app. The core runs the edited action
   * in place of the one the agent asked for.
   */
  answer(
    scope: Scope,
    approvalId: Id,
    answer: "allow" | "deny",
    keep?: Pick<Permission, "agentId" | "action" | "only" | "until">,
    edited?: Json,
  ): Promise<void>;
  saveRule(scope: Scope, rule: Omit<Permission, "id" | "madeBy" | "madeAt"> & { id?: Id }): Promise<Permission>;
  deleteRule(scope: Scope, id: Id): Promise<void>;
}
