# eslint-plugin-project-structure: project root `/app`

Reproduction for https://github.com/Igorkowalski94/eslint-plugin-project-structure/issues/66

The bug needs the project root to be `/app` (the usual working directory of a Docker image): the root is removed
from the resolved alias path with `replaceAll`, so the `/app/` of `src/app/` goes too, and `/app/src/app/start-app.ts`
becomes `srcstart-app.ts`.

```sh
# Fails: the project at /app
docker run --rm -v "$PWD:/src:ro" -w /app node:22 sh -c 'cp -r /src/. /app && npm install --silent && npx eslint src'

# Passes: the same project at /work
docker run --rm -v "$PWD:/src:ro" -w /work node:22 sh -c 'cp -r /src/. /work && npm install --silent && npx eslint src'
```

Why it does not show up in a usual checkout: the whole root plus `/` has to occur once more in the path. For
`/home/me/project` it never does; for the root `/app` it does as soon as there is a `src/app/` folder. Docker is the
simplest way to get a project at `/app`.
