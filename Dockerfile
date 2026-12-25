FROM node:24-alpine
WORKDIR /app
COPY package.json server.js oto.js gece.js story.js macera.js adisyon.js baglar.js en.js ./
COPY public ./public
RUN mkdir data && chown node:node data
USER node
ENV PORT=8080
EXPOSE 8080
VOLUME /app/data
CMD ["node", "server.js"]
