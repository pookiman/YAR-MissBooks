
const { useState } = React

export function LongTxt({ txt, length = 100 }) {
    const [isExpanded, setIsExpanded] = useState(false)

    // Short text - nothing to hide
    if (txt.length <= length) return <p className="long-txt">{txt}</p>

    const txtToShow = isExpanded ? txt : txt.substring(0, length) + '...'

    return (
        <p className="long-txt">
            {txtToShow}
            <button className="btn-link" onClick={() => setIsExpanded(isExpanded => !isExpanded)}>
                {isExpanded ? 'Read less' : 'Read more'}
            </button>
        </p>
    )
}
