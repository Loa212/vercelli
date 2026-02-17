import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { MutationCache, QueryClient } from '@tanstack/react-query'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'

export const queryClient = new QueryClient({
	mutationCache: new MutationCache({
		onSuccess: () => {
			queryClient.invalidateQueries();
		},
	}),
	defaultOptions: {
		queries: {
			staleTime: 10_000,
		},
	},
});


export function getRouter() {
  
  const router = createRouter({
    routeTree,
    context: { queryClient},
    defaultPreload: 'intent',
    defaultErrorComponent: () => <p>Error</p>,
    defaultNotFoundComponent: () => <p>Not Found</p>,
    scrollRestoration: true,
  })

  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  })
  return router
}