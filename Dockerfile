FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends libsqlite3-dev locales \
    && rm -rf /var/lib/apt/lists/* \
    && locale-gen C.UTF-8
ENV LANG=C.UTF-8
ENV LC_ALL=C.UTF-8
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN chmod +x startup.sh
EXPOSE 8501
EXPOSE 8000
CMD ["./startup.sh"]
