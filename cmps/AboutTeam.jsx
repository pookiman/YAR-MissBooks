
export function AboutTeam() {
    const team = [
        { name: 'Miss Books', role: 'Head librarian' },
        { name: 'Yoav', role: 'Full-stack developer' },
    ]

    return (
        <section className="about-team animate__animated animate__fadeIn">
            <h3>Our Team</h3>
            <ul>
                {team.map(member => <li key={member.name}><strong>{member.name}</strong> - {member.role}</li>)}
            </ul>
        </section>
    )
}
