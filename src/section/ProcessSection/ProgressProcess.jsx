import ProcessCounter from '@/components/ProcessCounter'
import React from 'react'

const stats = [
  {
    id: 1,
    value: 150,
    title: 'Projects Completed',
  },
  {
    id: 2,
    value: 20,
    title: 'Years of Experience',
  },
  {
    id: 3,
    value: 12,
    title: 'Design Awards',
  },
  {
    id: 4,
    value: 8,
    title: 'Global Cities',
  },
]
function ProgressProcess() {
  return (
    <div className='bg-black text-gray-100 h-[450px] p-24'>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
  {stats.map(({ id, value, title }) => (
    <div
      key={id}
      className="text-center"
    >
      <h2 className="text-6xl font-serif">
        <ProcessCounter value={value} />+
      </h2>

      <p className="mt-4 font-medium text-md text-gray-600">
        {title}
      </p>
    </div>
  ))}
</div>
    </div>
  )
}

export default ProgressProcess
