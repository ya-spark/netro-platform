# The build context is netro-gateway's built files. Python is for the tools you write yourself, and the
# certificates are for the websites they open.
FROM node:24-slim
RUN apt-get update && apt-get install -y --no-install-recommends python3 ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /opt/gateway
COPY app/package.json app/package-lock.json ./
COPY app/vendor ./vendor
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY app/dist ./dist
COPY gateway-start.mjs ./
RUN mkdir /data && chown node:node /data
USER node
ENV NETRO_GATEWAY_FOLDER=/data
ENTRYPOINT ["node", "gateway-start.mjs"]
CMD ["start", "--port", "6031", "--pages-port", "8751", "--host", "0.0.0.0", "--plain", "--names", "127.0.0.1,localhost,gateway,yaseenmd.com,www.yaseenmd.com"]
