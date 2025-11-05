
interface HeadingProps {
    label: string
}

const Heading = ({label}: HeadingProps) => {
    return (
        <section className="container py-10">
            <h2 className="font-semibold text-2xl capitalize">
                {label}
            </h2>
        </section>
    )
}

export default Heading