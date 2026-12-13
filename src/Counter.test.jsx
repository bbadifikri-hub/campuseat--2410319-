import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Counter from './Counter.jsx'
import userEvent from '@testing-library/user-event'

// arrange (render ), act ( apa yang user buat ), assert (expectation)

describe('Counter', () => {
    it('startss at 0', () => {
        render(<Counter />)
        expect(screen.getByText('Count: 0')).toBeInTheDocument()
    })

    it('goes up when +1 is clicked', async () => {
        render(<Counter />)
        await userEvent.click(screen.getByRole('button', { name: '+1' }))
        expect(screen.getByText('Count: 1')).toBeInTheDocument()
    })

    it('stops at the maximum', async () => {
        render(<Counter max={2} />)
        const plus = screen.getByRole('button', { name: '+1' })
        await userEvent.click(plus)
        await userEvent.click(plus)
        expect(plus).toBeDisabled()
    })

})