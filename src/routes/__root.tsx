import { createRootRoute, Outlet, useRouterState } from "@tanstack/react-router"
import { useEffect } from "react"
import Navigation from "../components/Navigation"

export const Route = createRootRoute({
    component: Layout
})

function Layout() {
    const { matches } = useRouterState()
    const activeMatch = matches[matches.length - 1]
    const { title } = activeMatch.context

    useEffect(() => {
        document.title = title
    }, [title])

    return (
        <>
            <Navigation />
            <main className="p-5">
                <Outlet />
            </main>
        </>


    )
}

