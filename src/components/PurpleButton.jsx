import { useState } from 'react'
import StarBorder from './StarBorder'
import './PurpleButton.css'

// the star animation draws on a <canvas>, which can't read CSS variables,
// so resolve the global purple once here
const readPurple = () =>
  getComputedStyle(document.documentElement).getPropertyValue('--color-purple').trim() || '#c586c0'

function PurpleButton({ className = '', ...props }) {
  const [purple] = useState(readPurple)

  return (
    <StarBorder
      className={`btn-purple ${className}`}
      color={purple}
      radius={8}
      thickness={1}
      duration={5}
      hover="lap"
      backgroundColor="var(--color-bg)"
      textColor="var(--color-text)"
      borderColor="color-mix(in srgb, var(--color-purple) 45%, transparent)"
      {...props}
    />
  )
}

export default PurpleButton