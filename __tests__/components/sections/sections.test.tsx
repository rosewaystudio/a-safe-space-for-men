import React from 'react'
import { screen } from '@testing-library/react'
import { render } from '../../utils/test-utils'
import SimpleStats from '@/components/sections/SimpleStats'
import SimpleBio from '@/components/sections/SimpleBio'
import TeamMemberCard from '@/components/sections/TeamMemberCard'
import type { TeamMember } from '@/types/about'

const member: TeamMember = {
  id: 1,
  name: 'Jordan Example',
  title: 'Board Member',
  image: '/images/team/jordan.jpg',
  bio: 'First paragraph.\n\nSecond paragraph.',
  email: 'jordan@example.org',
  linkedin: 'linkedin.com/in/jordan-example',
}

describe('SimpleStats', () => {
  it('renders a heading and one card per stat', () => {
    render(
      <SimpleStats
        stats={[
          { percentage: '40%', description: 'Stat one', icon: <span data-testid="icon" /> },
          { percentage: '4x', description: 'Stat two', icon: <span data-testid="icon" /> },
        ]}
      />
    )
    expect(screen.getByRole('heading', { level: 2, name: /the challenge we address/i })).toBeInTheDocument()
    expect(screen.getByText('40%')).toBeInTheDocument()
    expect(screen.getByText('Stat two')).toBeInTheDocument()
    expect(screen.getAllByTestId('icon')).toHaveLength(2)
  })

  it('renders no cards for an empty list', () => {
    const { container } = render(<SimpleStats stats={[]} />)
    expect(container.querySelector('.grid')?.children).toHaveLength(0)
  })
})

describe('TeamMemberCard', () => {
  it('shows the photo with descriptive alt text, name and title', () => {
    render(<TeamMemberCard member={member} onBioClick={jest.fn()} />)
    expect(screen.getByRole('img', { name: 'Jordan Example, Board Member' })).toHaveAttribute('src', member.image)
    expect(screen.getByRole('heading', { level: 3, name: member.name })).toBeInTheDocument()
    expect(screen.getByText(member.title)).toBeInTheDocument()
  })

  it('shows a placeholder when there is no photo', () => {
    render(<TeamMemberCard member={{ ...member, image: '' }} onBioClick={jest.fn()} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText(/image coming soon/i)).toBeInTheDocument()
  })

  it('calls onBioClick when Read Biography is clicked', async () => {
    const onBioClick = jest.fn()
    const { user } = render(<TeamMemberCard member={member} onBioClick={onBioClick} />)
    await user.click(screen.getByRole('button', { name: /read biography/i }))
    expect(onBioClick).toHaveBeenCalled()
  })
})

describe('SimpleBio', () => {
  it('renders nothing without a member', () => {
    const { container } = render(<SimpleBio member={null} onClose={jest.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('splits the bio into paragraphs', () => {
    render(<SimpleBio member={member} onClose={jest.fn()} />)
    expect(screen.getByText('First paragraph.').tagName).toBe('P')
    expect(screen.getByText('Second paragraph.').tagName).toBe('P')
  })

  it('links email and LinkedIn when provided', () => {
    render(<SimpleBio member={member} onClose={jest.fn()} />)
    expect(screen.getByText(/connect with jordan/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: member.email })).toHaveAttribute('href', `mailto:${member.email}`)
    const li = screen.getByRole('link', { name: member.linkedin })
    expect(li).toHaveAttribute('href', `https://${member.linkedin}`)
    expect(li).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })

  it('omits the contact block when there is no email or LinkedIn', () => {
    render(<SimpleBio member={{ ...member, email: undefined, linkedin: undefined }} onClose={jest.fn()} />)
    expect(screen.queryByText(/connect with/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('calls onClose from the labelled close button', async () => {
    const onClose = jest.fn()
    const { user } = render(<SimpleBio member={member} onClose={onClose} />)
    await user.click(screen.getByRole('button', { name: /close biography/i }))
    expect(onClose).toHaveBeenCalled()
  })
})
