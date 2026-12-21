import type { SyntheticEvent } from 'react'

type IconProps = {
    src: string,
    size?: number,
    alt: string,
    className?: string,
    onError?: (event: SyntheticEvent<HTMLImageElement>) => void,
}

export const Icon = (
    {
        src,
        size = 24,
        alt,
        className,
        onError
    }: IconProps) => {
    return (
            <img
                src={src}
                width={size}
                height={size}
                alt={alt}
                className={className}
                onError={onError}
            />
    );
};
