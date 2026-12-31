# Sign-in

One sign-in for every Netro product. NetroBot and Netro Gateway use it, so a change here reaches both once each takes the new version.

- `@netro-auth/core` has `Passwords`, which checks a password and slows down guessing, and `Sessions`, which remembers who is signed in. The product says where to keep both.
- `@netro-auth/core/pages` has the forms, as React components. `SignInGate` shows the product only to someone who is signed in. The product answers `/api/auth` and the addresses under it, and brings the styles.

There is one user, `netro`. The password is what `NETRO_PASSWORD` says when the program starts, or else `netro`. It works until the owner chooses another, which nobody has to. `netro` is known to everyone, so a product must refuse it from a public address. Several users come with [025](../../docs/specs/025-users-and-workspaces.md).

## Take a new version into a product

The package is not in the npm registry, so each product has a built copy in its `vendor` folder.

```sh
# In netro-gateway
(cd ../netro-platform/packages/auth && npm ci && npm pack --pack-destination ../../../netro-gateway/vendor)
npm install ./vendor/netro-auth-core-0.1.0.tgz --save-dev

# In netrobot
node scripts/update-runtime.mjs ../netro-runtime ../netro-platform/packages/auth
```

Products are public, so nothing in this package may name what is not.
