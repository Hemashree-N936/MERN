/**
 * Tailwind CSS Component Showcase
 * Demonstrates various Tailwind utilities and patterns
 */

import Button from './components/Button'
import Card from './components/Card'
import { Container, Grid, Flex } from './components/Layout'

export default function TailwindShowcase() {
  return (
    <Container className="py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Tailwind CSS Showcase
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Explore the power of utility-first CSS with Tailwind
        </p>
      </div>

      {/* Buttons Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Buttons
        </h2>
        <Flex gap={4} className="flex-wrap">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="secondary" size="sm">Small</Button>
        </Flex>
      </div>

      {/* Cards Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Cards
        </h2>
        <Grid cols={3}>
          <Card
            title="Feature One"
            description="Beautiful, responsive card component"
          >
            <p className="text-gray-600 dark:text-gray-300">
              Tailwind makes it easy to build consistent UI components.
            </p>
          </Card>

          <Card
            title="Feature Two"
            description="Dark mode support included"
          >
            <p className="text-gray-600 dark:text-gray-300">
              Toggle dark mode to see automatic theme switching.
            </p>
          </Card>

          <Card
            title="Feature Three"
            description="Fully responsive design"
          >
            <p className="text-gray-600 dark:text-gray-300">
              Resize your browser to see responsive behavior.
            </p>
          </Card>
        </Grid>
      </div>

      {/* Badges Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Badges
        </h2>
        <Flex gap={3} className="flex-wrap">
          <span className="badge-primary">Primary</span>
          <span className="badge-success">Success</span>
          <span className="badge-warning">Warning</span>
          <span className="badge-danger">Danger</span>
        </Flex>
      </div>

      {/* Responsive Grid Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Responsive Grid
        </h2>
        <Grid cols={4}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900 dark:to-primary-800 rounded-lg p-6 flex-center flex-col"
            >
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {item}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Item {item}
              </div>
            </div>
          ))}
        </Grid>
      </div>

      {/* Typography Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Typography
        </h2>
        <div className="space-y-4">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
            Heading 3 (text-3xl)
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Large text (text-xl) - Use for introductory paragraphs
          </p>
          <p className="text-base text-gray-600 dark:text-gray-300">
            Base text (text-base) - Standard paragraph text
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Small text (text-sm) - Use for metadata and captions
          </p>
        </div>
      </div>

      {/* Form Elements Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Form Elements
        </h2>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
              Message
            </label>
            <textarea
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Your message here..."
            />
          </div>

          <Button variant="primary">Submit</Button>
        </form>
      </div>
    </Container>
  )
}
