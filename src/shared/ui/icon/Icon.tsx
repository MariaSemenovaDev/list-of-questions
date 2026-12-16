type IconProps = {
    src: string,
    size?: number,
    alt: string,
    className?: string,
}

export const Icon = (
    {
        src,
        size,
        alt,
        className
    }: IconProps) => {
    return (
            <img
                src={src}
                width={size}
                height={size}
                alt={alt}
                className={className}
            />
    );
};