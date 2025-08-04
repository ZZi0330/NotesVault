import { Link } from "@tanstack/react-router"
import gsap from "gsap"
import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const Navigation = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuRef = useRef(null)
    const menuItemsRef = useRef([])

    useEffect(() => {
       menuItemsRef.current = Array.from(document.querySelectorAll('.menu-item'))
    }, [])

    useEffect(() => {
      if (menuRef.current) {
        if (isMenuOpen) {
            gsap.to (menuRef.current, {
                opacity: 1,
                x: 0,
                display: 'flex',
                duration: 0.5,
                ease: 'power2.out',
                onComplete: () => {
                    gsap.set(menuRef.current, { pointerEvents: 'auto' })
                }
            })
        } else {
            gsap.to (menuRef.current, {
                opacity: 0,
                x: "100%",
                duration: 0.5,
                ease: 'power2.in',
                onComplete: () => {
                    gsap.set(menuRef.current, { pointerEvents: 'none' })
                }
            })
        }
      }
    }, [isMenuOpen])

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }


      const headerConditionalClasses = isMenuOpen
        ? " " 
        : "md:px-10 md:py-8 md:h-30 md:flex-wrap md:bg-gray-900 flex items-center justify-between relative"; 

    return (
         <header className={headerConditionalClasses}>
      
            <Link to="/" className="hidden md:block text-2xl border-2 border-blue-300 rounded-lg px-4 py-2 hover:bg-gray-600 font-bold">笔记库</Link>


            <div className="hidden md:flex items-center gap-x-20">
                <Link
                    to="/"
                    className="text-2xl sm:px-4 sm:py-2 rounded-sm flex items-center gap-y-2 font-bold"
                    activeProps={() => ({
                       className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                        className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    库</Link>

                <Link
                    to="/notes"
                    className="text-2xl sm:px-4 sm:py-2 rounded-sm flex items-center gap-y-2 font-bold"
                    activeProps={() => ({
                         className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                        className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    笔记</Link>


                <Link
                    to="/tags"
                    className="text-2xl sm:px-4 sm:py-2 rounded-sm flex items-center gap-y-2 font-bold"
                    activeProps={() => ({
                         className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                         className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    标签</Link>

            </div>

            <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
                <Menu className="w-8 h-8 text-gray-100 absolute right-3 top-6"/>
            </div>

            <div ref={menuRef} className="fixed top-0 right-0 bottom-0 bg-gray-800 p-20 z-50 shadow-lg flex flex-col items-center gap-y-10 transform translate-x-full opacity-0 pointer-events-none">
                <button onClick={toggleMenu} className="absolute items-center top-10">
                    <X className="w-8 h-8 text-gray-100"/>
                </button>

                  <Link
                    to="/"
                    className="text-2xl rounded-sm flex items-center gap-y-2 font-bold menu-item mt-10"
                    activeProps={() => ({
                        className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                         className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    库</Link>

                <Link
                    to="/notes"
                       className="text-2xl rounded-sm flex items-center gap-y-2 font-bold menu-item"
                    activeProps={() => ({
                          className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                       className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    笔记</Link>


                <Link
                    to="/tags"
                      className="text-2xl rounded-sm flex items-center gap-y-2 font-bold menu-item"
                    activeProps={() => ({
                          className: "text-white items-center justify-center bg-gray-500 h-10 w-20",
                    })}
                    inactiveProps={() => ({
                        className: "text-gray-400 h-10 w-20 items-center justify-center",
                    })}
                >
                    标签</Link>

            

      
 
</div> 

        </header>
    )
}

export default Navigation