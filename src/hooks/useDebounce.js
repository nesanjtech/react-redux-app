import { useEffect, useState } from "react"

export const useDebounce = (value, delay) => {
    const [searchDebounce, setSearchDebounce] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchDebounce(value)
        }, delay)

        return () => clearInterval(timer)
    }, [value, delay]);

    return searchDebounce
}