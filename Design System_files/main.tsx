import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=5af521ad"; const _jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import "/src/telemetry/instrument.ts";
import "/node_modules/.vite/deps/regenerator-runtime.js?v=5af521ad";
import "/node_modules/.pnpm/katex@0.16.45/node_modules/katex/dist/katex.min.css?t=1782421040757";
import __vite__cjsImport4_reactDom_client from "/node_modules/.vite/deps/react-dom_client.js?v=5af521ad"; const createRoot = __vite__cjsImport4_reactDom_client["createRoot"];
import App from "/src/App.tsx?t=1782431473799";
import "/src/theme.css?t=1782421040757";
import "/src/index.css?t=1782431473799";
import { AppProvider, AuthProvider } from "/src/providers/providers.ts?t=1782409493532";
import { GoogleOAuthProvider } from "/node_modules/.vite/deps/@react-oauth_google.js?v=5af521ad";
import ENV from "/src/config/env.ts";
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "/node_modules/.vite/deps/@tanstack_react-query.js?v=5af521ad";
import { ModalProvider } from "/src/contexts/ModalContext.tsx";
import { initializeMathCopyHandler } from "/src/lib/mathCopy.ts";
import { HelmetProvider } from "/node_modules/.vite/deps/react-helmet-async.js?v=5af521ad";
import { ErrorBoundary } from "/src/components/ErrorBoundary.tsx";
import { telemetry } from "/src/telemetry/telemetry.service.ts";
async function prepare() {
    // if (import.meta.env.DEV) {
    //   const { enableMocking } = await import('./services/mocks/mock');
    //   return enableMocking();
    // }
    return Promise.resolve();
}
const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (error, query)=>{
            telemetry.captureError(error, {
                source: 'react_query',
                operation: 'query',
                query_hash: query.queryHash
            });
        }
    }),
    mutationCache: new MutationCache({
        onError: (error, _variables, _context, mutation)=>{
            telemetry.captureError(error, {
                source: 'react_query',
                operation: 'mutation',
                mutation_key: mutation.options.mutationKey?.join(':')
            });
        }
    })
});
initializeMathCopyHandler();
prepare().then(()=>{
    createRoot(document.getElementById('root')).render(// <StrictMode>
    /*#__PURE__*/ _jsxDEV(ErrorBoundary, {
        children: /*#__PURE__*/ _jsxDEV(HelmetProvider, {
            children: /*#__PURE__*/ _jsxDEV(AuthProvider, {
                children: /*#__PURE__*/ _jsxDEV(GoogleOAuthProvider, {
                    clientId: ENV.GOOGLE_CLIENT_ID,
                    children: /*#__PURE__*/ _jsxDEV(QueryClientProvider, {
                        client: queryClient,
                        children: /*#__PURE__*/ _jsxDEV(AppProvider, {
                            children: /*#__PURE__*/ _jsxDEV(ModalProvider, {
                                children: /*#__PURE__*/ _jsxDEV(App, {}, void 0, false, {
                                    fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                                    lineNumber: 60,
                                    columnNumber: 21
                                }, this)
                            }, void 0, false, {
                                fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                                lineNumber: 59,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                            lineNumber: 58,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                        lineNumber: 57,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                    lineNumber: 56,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
                lineNumber: 55,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
            lineNumber: 54,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "/Users/angela/Desktop/repos/frontend/src/main.tsx",
        lineNumber: 53,
        columnNumber: 7
    }, this));
}).catch((error)=>{
    telemetry.captureError(error, {
        source: 'app_bootstrap'
    });
    throw error;
});

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1haW4udHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi90ZWxlbWV0cnkvaW5zdHJ1bWVudCc7XG5pbXBvcnQgJ3JlZ2VuZXJhdG9yLXJ1bnRpbWUnO1xuaW1wb3J0ICdrYXRleC9kaXN0L2thdGV4Lm1pbi5jc3MnO1xuaW1wb3J0IHsgY3JlYXRlUm9vdCB9IGZyb20gJ3JlYWN0LWRvbS9jbGllbnQnO1xuaW1wb3J0IEFwcCBmcm9tICcuL0FwcCc7XG5pbXBvcnQgJy4vdGhlbWUuY3NzJztcbmltcG9ydCAnLi9pbmRleC5jc3MnO1xuaW1wb3J0IHsgQXBwUHJvdmlkZXIsIEF1dGhQcm92aWRlciB9IGZyb20gJ0Bwcm92aWRlcnMnO1xuaW1wb3J0IHsgR29vZ2xlT0F1dGhQcm92aWRlciB9IGZyb20gJ0ByZWFjdC1vYXV0aC9nb29nbGUnO1xuaW1wb3J0IEVOViBmcm9tICcuL2NvbmZpZy9lbnYnO1xuaW1wb3J0IHsgTXV0YXRpb25DYWNoZSwgUXVlcnlDYWNoZSwgUXVlcnlDbGllbnQsIFF1ZXJ5Q2xpZW50UHJvdmlkZXIgfSBmcm9tICdAdGFuc3RhY2svcmVhY3QtcXVlcnknO1xuaW1wb3J0IHsgTW9kYWxQcm92aWRlciB9IGZyb20gJ0AvY29udGV4dHMvTW9kYWxDb250ZXh0JztcbmltcG9ydCB7IGluaXRpYWxpemVNYXRoQ29weUhhbmRsZXIgfSBmcm9tICdAL2xpYi9tYXRoQ29weSc7XG5pbXBvcnQgeyBIZWxtZXRQcm92aWRlciB9IGZyb20gJ3JlYWN0LWhlbG1ldC1hc3luYyc7XG5pbXBvcnQgeyBFcnJvckJvdW5kYXJ5IH0gZnJvbSAnQC9jb21wb25lbnRzL0Vycm9yQm91bmRhcnknO1xuaW1wb3J0IHsgdGVsZW1ldHJ5IH0gZnJvbSAnQC90ZWxlbWV0cnkvdGVsZW1ldHJ5LnNlcnZpY2UnO1xuXG5hc3luYyBmdW5jdGlvbiBwcmVwYXJlKCkge1xuICAvLyBpZiAoaW1wb3J0Lm1ldGEuZW52LkRFVikge1xuICAvLyAgIGNvbnN0IHsgZW5hYmxlTW9ja2luZyB9ID0gYXdhaXQgaW1wb3J0KCcuL3NlcnZpY2VzL21vY2tzL21vY2snKTtcbiAgLy8gICByZXR1cm4gZW5hYmxlTW9ja2luZygpO1xuICAvLyB9XG4gIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbn1cblxuY29uc3QgcXVlcnlDbGllbnQgPSBuZXcgUXVlcnlDbGllbnQoe1xuICBxdWVyeUNhY2hlOiBuZXcgUXVlcnlDYWNoZSh7XG4gICAgb25FcnJvcjogKGVycm9yLCBxdWVyeSkgPT4ge1xuICAgICAgdGVsZW1ldHJ5LmNhcHR1cmVFcnJvcihlcnJvciwge1xuICAgICAgICBzb3VyY2U6ICdyZWFjdF9xdWVyeScsXG4gICAgICAgIG9wZXJhdGlvbjogJ3F1ZXJ5JyxcbiAgICAgICAgcXVlcnlfaGFzaDogcXVlcnkucXVlcnlIYXNoLFxuICAgICAgfSk7XG4gICAgfSxcbiAgfSksXG4gIG11dGF0aW9uQ2FjaGU6IG5ldyBNdXRhdGlvbkNhY2hlKHtcbiAgICBvbkVycm9yOiAoZXJyb3IsIF92YXJpYWJsZXMsIF9jb250ZXh0LCBtdXRhdGlvbikgPT4ge1xuICAgICAgdGVsZW1ldHJ5LmNhcHR1cmVFcnJvcihlcnJvciwge1xuICAgICAgICBzb3VyY2U6ICdyZWFjdF9xdWVyeScsXG4gICAgICAgIG9wZXJhdGlvbjogJ211dGF0aW9uJyxcbiAgICAgICAgbXV0YXRpb25fa2V5OiBtdXRhdGlvbi5vcHRpb25zLm11dGF0aW9uS2V5Py5qb2luKCc6JyksXG4gICAgICB9KTtcbiAgICB9LFxuICB9KSxcbn0pO1xuXG5pbml0aWFsaXplTWF0aENvcHlIYW5kbGVyKCk7XG5cbnByZXBhcmUoKVxuICAudGhlbigoKSA9PiB7XG4gICAgY3JlYXRlUm9vdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm9vdCcpISkucmVuZGVyKFxuICAgICAgLy8gPFN0cmljdE1vZGU+XG4gICAgICA8RXJyb3JCb3VuZGFyeT5cbiAgICAgICAgPEhlbG1ldFByb3ZpZGVyPlxuICAgICAgICAgIDxBdXRoUHJvdmlkZXI+XG4gICAgICAgICAgICA8R29vZ2xlT0F1dGhQcm92aWRlciBjbGllbnRJZD17RU5WLkdPT0dMRV9DTElFTlRfSUR9PlxuICAgICAgICAgICAgICA8UXVlcnlDbGllbnRQcm92aWRlciBjbGllbnQ9e3F1ZXJ5Q2xpZW50fT5cbiAgICAgICAgICAgICAgICA8QXBwUHJvdmlkZXI+XG4gICAgICAgICAgICAgICAgICA8TW9kYWxQcm92aWRlcj5cbiAgICAgICAgICAgICAgICAgICAgPEFwcCAvPlxuICAgICAgICAgICAgICAgICAgPC9Nb2RhbFByb3ZpZGVyPlxuICAgICAgICAgICAgICAgIDwvQXBwUHJvdmlkZXI+XG4gICAgICAgICAgICAgIDwvUXVlcnlDbGllbnRQcm92aWRlcj5cbiAgICAgICAgICAgIDwvR29vZ2xlT0F1dGhQcm92aWRlcj5cbiAgICAgICAgICA8L0F1dGhQcm92aWRlcj5cbiAgICAgICAgPC9IZWxtZXRQcm92aWRlcj5cbiAgICAgIDwvRXJyb3JCb3VuZGFyeT5cbiAgICAgIC8vIDwvU3RyaWN0TW9kZT5cbiAgICApO1xuICB9KVxuICAuY2F0Y2goZXJyb3IgPT4ge1xuICAgIHRlbGVtZXRyeS5jYXB0dXJlRXJyb3IoZXJyb3IsIHsgc291cmNlOiAnYXBwX2Jvb3RzdHJhcCcgfSk7XG4gICAgdGhyb3cgZXJyb3I7XG4gIH0pO1xuIl0sIm5hbWVzIjpbImNyZWF0ZVJvb3QiLCJBcHAiLCJBcHBQcm92aWRlciIsIkF1dGhQcm92aWRlciIsIkdvb2dsZU9BdXRoUHJvdmlkZXIiLCJFTlYiLCJNdXRhdGlvbkNhY2hlIiwiUXVlcnlDYWNoZSIsIlF1ZXJ5Q2xpZW50IiwiUXVlcnlDbGllbnRQcm92aWRlciIsIk1vZGFsUHJvdmlkZXIiLCJpbml0aWFsaXplTWF0aENvcHlIYW5kbGVyIiwiSGVsbWV0UHJvdmlkZXIiLCJFcnJvckJvdW5kYXJ5IiwidGVsZW1ldHJ5IiwicHJlcGFyZSIsIlByb21pc2UiLCJyZXNvbHZlIiwicXVlcnlDbGllbnQiLCJxdWVyeUNhY2hlIiwib25FcnJvciIsImVycm9yIiwicXVlcnkiLCJjYXB0dXJlRXJyb3IiLCJzb3VyY2UiLCJvcGVyYXRpb24iLCJxdWVyeV9oYXNoIiwicXVlcnlIYXNoIiwibXV0YXRpb25DYWNoZSIsIl92YXJpYWJsZXMiLCJfY29udGV4dCIsIm11dGF0aW9uIiwibXV0YXRpb25fa2V5Iiwib3B0aW9ucyIsIm11dGF0aW9uS2V5Iiwiam9pbiIsInRoZW4iLCJkb2N1bWVudCIsImdldEVsZW1lbnRCeUlkIiwicmVuZGVyIiwiY2xpZW50SWQiLCJHT09HTEVfQ0xJRU5UX0lEIiwiY2xpZW50IiwiY2F0Y2giXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLHlCQUF5QjtBQUNoQyxPQUFPLHNCQUFzQjtBQUM3QixPQUFPLDJCQUEyQjtBQUNsQyxTQUFTQSxVQUFVLFFBQVEsbUJBQW1CO0FBQzlDLE9BQU9DLFNBQVMsUUFBUTtBQUN4QixPQUFPLGNBQWM7QUFDckIsT0FBTyxjQUFjO0FBQ3JCLFNBQVNDLFdBQVcsRUFBRUMsWUFBWSxRQUFRLGFBQWE7QUFDdkQsU0FBU0MsbUJBQW1CLFFBQVEsc0JBQXNCO0FBQzFELE9BQU9DLFNBQVMsZUFBZTtBQUMvQixTQUFTQyxhQUFhLEVBQUVDLFVBQVUsRUFBRUMsV0FBVyxFQUFFQyxtQkFBbUIsUUFBUSx3QkFBd0I7QUFDcEcsU0FBU0MsYUFBYSxRQUFRLDBCQUEwQjtBQUN4RCxTQUFTQyx5QkFBeUIsUUFBUSxpQkFBaUI7QUFDM0QsU0FBU0MsY0FBYyxRQUFRLHFCQUFxQjtBQUNwRCxTQUFTQyxhQUFhLFFBQVEsNkJBQTZCO0FBQzNELFNBQVNDLFNBQVMsUUFBUSxnQ0FBZ0M7QUFFMUQsZUFBZUM7SUFDYiw2QkFBNkI7SUFDN0IscUVBQXFFO0lBQ3JFLDRCQUE0QjtJQUM1QixJQUFJO0lBQ0osT0FBT0MsUUFBUUMsT0FBTztBQUN4QjtBQUVBLE1BQU1DLGNBQWMsSUFBSVYsWUFBWTtJQUNsQ1csWUFBWSxJQUFJWixXQUFXO1FBQ3pCYSxTQUFTLENBQUNDLE9BQU9DO1lBQ2ZSLFVBQVVTLFlBQVksQ0FBQ0YsT0FBTztnQkFDNUJHLFFBQVE7Z0JBQ1JDLFdBQVc7Z0JBQ1hDLFlBQVlKLE1BQU1LLFNBQVM7WUFDN0I7UUFDRjtJQUNGO0lBQ0FDLGVBQWUsSUFBSXRCLGNBQWM7UUFDL0JjLFNBQVMsQ0FBQ0MsT0FBT1EsWUFBWUMsVUFBVUM7WUFDckNqQixVQUFVUyxZQUFZLENBQUNGLE9BQU87Z0JBQzVCRyxRQUFRO2dCQUNSQyxXQUFXO2dCQUNYTyxjQUFjRCxTQUFTRSxPQUFPLENBQUNDLFdBQVcsRUFBRUMsS0FBSztZQUNuRDtRQUNGO0lBQ0Y7QUFDRjtBQUVBeEI7QUFFQUksVUFDR3FCLElBQUksQ0FBQztJQUNKcEMsV0FBV3FDLFNBQVNDLGNBQWMsQ0FBQyxTQUFVQyxNQUFNLENBQ2pELGVBQWU7a0JBQ2YsUUFBQzFCO2tCQUNDLGNBQUEsUUFBQ0Q7c0JBQ0MsY0FBQSxRQUFDVDswQkFDQyxjQUFBLFFBQUNDO29CQUFvQm9DLFVBQVVuQyxJQUFJb0MsZ0JBQWdCOzhCQUNqRCxjQUFBLFFBQUNoQzt3QkFBb0JpQyxRQUFReEI7a0NBQzNCLGNBQUEsUUFBQ2hCO3NDQUNDLGNBQUEsUUFBQ1E7MENBQ0MsY0FBQSxRQUFDVDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQVVuQixHQUNDMEMsS0FBSyxDQUFDdEIsQ0FBQUE7SUFDTFAsVUFBVVMsWUFBWSxDQUFDRixPQUFPO1FBQUVHLFFBQVE7SUFBZ0I7SUFDeEQsTUFBTUg7QUFDUiJ9