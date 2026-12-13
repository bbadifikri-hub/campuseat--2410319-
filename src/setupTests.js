// tambahkan matchers (toBeTheDocument & toBeDisabled) untuk testing-library
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
    cleanup()
    localStorage.clear()
})