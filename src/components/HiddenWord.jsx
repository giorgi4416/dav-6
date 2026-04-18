import { useState, useEffect } from 'react'

const hiddenWord = 'react'

export default function HiddenWord() {
    const [typed, setTyped] = useState('')
    const [found, setFound] = useState(false)

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'Backspace') {
                setTyped(prev => prev.slice(0, -1))
                return
            }
            if (e.key.length !== 1) return

            setTyped(prev => {
                const updated = prev + e.key
                if (updated.toLowerCase().includes(hiddenWord)) {
                    setFound(true)
                }
                return updated
            })
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [])

    const handleReset = () => {
        setTyped('')
        setFound(false)
    }

    return (
        <div>
            <h2 style={{ marginBottom: '10px' }}>Hidden Word</h2>
            <p style={{ fontSize: '13px', color: '#999', marginBottom: '12px' }}>
                კლავიატურაზე დაწერე რაიმე — სცადე იპოვო დამალული სიტყვა
            </p>

            <div style={{
                border: '1px solid #aaa',
                borderRadius: '6px',
                padding: '10px 14px',
                fontSize: '16px',
                minHeight: '42px',
                letterSpacing: '1px',
                marginBottom: '12px'
            }}>
                {typed || <span style={{ color: '#999' }}>დაიწყე აკრეფა...</span>}
            </div>

            {found && (
                <p style={{ color: '#4caf50', fontWeight: 'bold', marginBottom: '10px' }}>
                    🎉 იპოვე! დამალული სიტყვა იყო: <span>"{hiddenWord}"</span>
                </p>
            )}

            <button
                onClick={handleReset}
                style={{
                    padding: '7px 16px',
                    border: '1px solid #aaa',
                    background: 'transparent',
                    color: 'inherit',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '13px'
                }}
            >
                გასუფთავება
            </button>
        </div>
    )
}