# Chromium for custom tools that read websites. See server.py.
FROM debian:trixie-slim
RUN apt-get update && apt-get install -y --no-install-recommends python3 chromium ca-certificates && rm -rf /var/lib/apt/lists/*
COPY server.py /opt/browser/
RUN useradd --system --no-create-home browser
USER browser
CMD ["python3", "-u", "/opt/browser/server.py"]
