# Chromium that makes the PDFs and pictures of artefacts. See server.py.
FROM debian:trixie-slim
# Carlito is as wide as Calibri, which the slides are written in.
RUN apt-get update && apt-get install -y --no-install-recommends \
      python3 chromium poppler-utils \
      fonts-inter fonts-crosextra-carlito fonts-crosextra-caladea fonts-liberation \
      fonts-noto-core fonts-noto-cjk fonts-noto-color-emoji \
    && rm -rf /var/lib/apt/lists/*
COPY server.py /opt/printer/
RUN useradd --system --no-create-home printer
USER printer
CMD ["python3", "-u", "/opt/printer/server.py"]
