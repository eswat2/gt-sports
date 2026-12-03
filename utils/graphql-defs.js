// graphql-defs.js

import { buildSchema } from 'graphql'
import got from 'got'

const API_HOST = process.env.API_HOST
const GTS_HOST = process.env.GTS_HOST

// fetch `${host}/api/${api}` with the given query params as json...
const promiseApi = (host, api, params) => {
  const url = new URL(`${host}/api/${api}`)
  Object.entries(params ?? {}).forEach(([key, value]) =>
    url.searchParams.set(key, value)
  )
  return got(url).json()
}

// GRAPHQL -------------------------------------------
// Construct a schema, using GraphQL schema language
const schema = buildSchema(`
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
`)

// Provide resolver functions for your schema fields
const resolvers = {
  solution: ({ id }) => {
    return promiseApi(GTS_HOST, 'solution', { id })
  },
  stats: () => {
    return promiseApi(GTS_HOST, 'stats')
  },
  cars: () => {
    return promiseApi(GTS_HOST, 'cars')
  },
  exotics: () => {
    return promiseApi(GTS_HOST, 'exotics')
  },
  groups: () => {
    return promiseApi(GTS_HOST, 'groups')
  },
  makes: () => {
    return promiseApi(GTS_HOST, 'makes')
  },
  colors: ({ count }) => {
    return promiseApi(GTS_HOST, 'colors', { count })
  },
  hash: ({ count }) => {
    return promiseApi(API_HOST, 'hash', { count })
  },
  lorem: ({ count }) => {
    return promiseApi(API_HOST, 'lorem', { count })
  },
  slug: ({ count }) => {
    return promiseApi(API_HOST, 'slug', { count })
  },
  uuid: ({ count }) => {
    return promiseApi(API_HOST, 'uuid', { count })
  },
}

export { schema, resolvers }
