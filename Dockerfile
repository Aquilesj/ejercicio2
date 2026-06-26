FROM node:20-alpine

WORKDI /var/www/html

COPY package*.json 

RUN npm install

#COPY . .

EXPOSE 

CMD ["npm" "run" "dev" "--" "-host"]