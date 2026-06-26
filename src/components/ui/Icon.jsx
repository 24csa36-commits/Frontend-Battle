import { SVG_PATHS } from '../../assets/svgs/index.js'

export default function Icon({ name, size = 24, color = 'currentColor', className = '', ...props }) {
    const svg = SVG_PATHS[name]

    if (!svg) {
        console.warn(`Icon: "${name}" not found in SVG pack`)
        return null
    }

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={svg.viewBox}
            width={size}
            height={size}
            style={{ color }}
            className={className}
            aria-hidden="true"
            focusable="false"
            dangerouslySetInnerHTML={{ __html: svg.content }}
            {...props}
        />
    )
}