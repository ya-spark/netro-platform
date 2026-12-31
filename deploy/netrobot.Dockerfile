# The build context is what netrobot's scripts/package.mjs made: the program and its own Node.js.
FROM node:24-slim
COPY app /opt/netrobot
RUN mkdir /data && chown node:node /data
USER node
ENV NETROBOT_CONTAINER=1
ENTRYPOINT ["/opt/netrobot/runtime/node", "/opt/netrobot/apps/cli/dist/index.js"]
CMD ["start", "--data", "/data", "--port", "6030"]
