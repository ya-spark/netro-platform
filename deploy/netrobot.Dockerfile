# The build context is what netrobot's scripts/package.mjs made: the program and its own Node.js.
# Python is for the custom tools, such as the one that reads websites, which needs the certificates.
FROM node:24-slim
RUN apt-get update && apt-get install -y --no-install-recommends python3 ca-certificates && rm -rf /var/lib/apt/lists/*
COPY app /opt/netrobot
RUN mkdir /data && chown node:node /data
USER node
ENV NETROBOT_CONTAINER=1
ENTRYPOINT ["/opt/netrobot/runtime/node", "/opt/netrobot/apps/cli/dist/index.js"]
CMD ["start", "--data", "/data", "--port", "6030"]
