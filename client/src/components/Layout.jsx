/**
 * Example Tailwind CSS Layout Component
 * Demonstrates grid, flexbox, and responsive design
 */

export default function Container({ children, className = '' }) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}

export function Grid({ children, cols = 3 }) {
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }
  
  return (
    <div className={`grid ${colClasses[cols]} gap-6`}>
      {children}
    </div>
  )
}

export function Flex({ children, direction = 'row', justify = 'start', items = 'center', gap = 4, className = '' }) {
  const directionClass = direction === 'col' ? 'flex-col' : 'flex-row'
  const justifyClass = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  }[justify]
  const itemsClass = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  }[items]
  
  return (
    <div className={`flex ${directionClass} ${justifyClass} ${itemsClass} gap-${gap} ${className}`}>
      {children}
    </div>
  )
}
