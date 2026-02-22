FROM golang:1.20 AS gobuilder
WORKDIR /app
COPY main.go ./
COPY go.mod ./
COPY auth ./auth
COPY controllers ./controllers
COPY database ./database
COPY models ./models
COPY refresh ./refresh
COPY database ./database
RUN go get
RUN CGO_ENABLED=0 GOOS=linux go build -o server



FROM node:21 AS nodebuilder
WORKDIR /app
COPY  . .
RUN npm install
RUN npm run release


FROM scratch

COPY --from=gobuilder /app/server ./
COPY --from=nodebuilder /app/public ./public
COPY .env.release ./.env
COPY views ./views

EXPOSE 8080

ENTRYPOINT [ "/server" ]

