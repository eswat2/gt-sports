# gt-sports

A prototype GraphQL server which uses the cars from GT Sports (video game).  A technology demonstration built on the Vercel [Serverless Functions][edge-io].

Underneath, the resolvers use 2 different mock servers:

- [mock-gts][mock-gts] - _a simple REST server with GTS data_
- [mock-x43][mock-x43] - _a simple REST server with mock apis_

## dev

To try this locally, run the following:

1. `pnpm install`
2. `pnpm dev`

`pnpm dev` runs `vc dev` on port 8182, using your Vercel CLI login (`vc login`).

## docker

To run it in a container (the image serves `/` and `/graphql` with a small node server, `docker-server.js`, so it doesn't need `vc dev` or a Vercel token):

```
docker build -t gt-sports .
docker run --rm -p 8182:8182 gt-sports
```

## release

`pnpm release` checks the tree is clean, verifies the lockfile, runs prettier and cspell, then bumps the patch version, tags and pushes.

## graphql

- [/graphql][gql-io] - _the endpoint_ (served by [graphql-http][gqh-io]; this version doesn't include a built-in playground...)

Here's the current schema:

```
  type Query {
    solution(id: String = "42"): Solution
    stats: Stats
    cars: [GTSport]
    exotics: [GTSport]
    groups: [String]
    makes: [String]
    colors(count: Int = 4): [String]
    hash(count: Int = 4): [String]
    lorem(count: Int = 4): [String]
    slug(count: Int = 4): String
    uuid(count: Int = 4): [String]
  }

  type Solution {
    id: String
    data: DealerGroup
    summary: GroupSummary
  }

  type Stats {
    exotics: Int
    groups: Int
    makes: Int
    normal: Int
    total: Int
  }

  type DealerGroup {
    dealers: [Dealer]
  }

  type Dealer {
    dealerId: String
    name: String
    vehicles: [Vehicle]
  }

  type GTSport {
    year: Int
    make: String
    model: String
    group: String
  }

  type Vehicle {
    vin: String
    year: Int
    make: String
    model: String
    group: String
    color: String
    exotic: Boolean
  }

  type GroupSummary {
    groups: [String]
    makes: [String]
    vins: [String]
    counts: GroupCounts
  }

  type GroupCounts {
    dealers: Int
    groups: Int
    makes: Int
    vehicles: Int
  }
```

## references

- [graphql-http][gqh-io] -- _Simple, pluggable, zero-dependency, GraphQL over HTTP spec compliant server, client and audit suite._
- Guide -- [How can I enable CORS on Vercel?][add-cors]

## who

- Richard Hess
- [eswat2.github.io][eswat2-io]



[eswat2-io]: https://eswat2.github.io
[gql-io]: https://gt-sports.vercel.app/graphql
[mock-gts]: https://mock-gts.vercel.app/api
[mock-x43]: https://mock-x43.vercel.app/api
[gqh-io]: https://github.com/graphql/graphql-http
[add-cors]: https://vercel.com/guides/how-to-enable-cors
[edge-io]: https://vercel.com/docs/functions


