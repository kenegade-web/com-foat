import { resolve, join } from 'path'

export default function() {
    this.nuxt.hook('build:before', () => {
        const folder = resolve(__dirname, '../')
        const filename = resolve(folder, 'gtm.client.js')
        const { dst } = this.addTemplate(filename)
        this.options.plugins.push(join(this.options.buildDir, dst))
    })
}