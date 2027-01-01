import { index, layout, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  index('features/home/HomePage.tsx'),
  layout('app/RequireSignedInUser.tsx', [
    route('play', 'features/lobby/LobbyPage.tsx'),
    route('game', 'features/game/GamePage.tsx'),
  ]),
  route('*', 'app/UnknownPageRedirect.tsx'),
] satisfies RouteConfig
