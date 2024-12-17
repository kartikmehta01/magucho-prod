FROM public.ecr.aws/docker/library/node:18.12

RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app/

COPY . .

ARG NEXT_PUBLIC_BACKEND_URL
ENV NEXT_PUBLIC_BACKEND_URL ${NEXT_PUBLIC_BACKEND_URL}

ARG NEXT_PUBLIC_APP_GG_APP_ID
ENV NEXT_PUBLIC_APP_GG_APP_ID ${NEXT_PUBLIC_APP_GG_APP_ID}

RUN npm install -g yarn
RUN yarn global add nx --no-optional
RUN npm i -g pnpm --no-cache

# install dependencies
RUN pnpm install

# start app
RUN nx build user
EXPOSE 3000
CMD nx serve user --prod
