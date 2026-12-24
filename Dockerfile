FROM node:24-alpine
WORKDIR /app
COPY package.json server.js oto.js story.js macera.js ./
COPY public ./public
RUN mkdir data && chown node:node data
USER node
ENV PORT=8080
EXPOSE 8080
VOLUME /app/data
CMD ["node", "server.js"]
