import Image from 'next/image';

interface Biti9LogoProps {
    className?: string;
    width?: number;
    height?: number;
}

export default function Biti9Logo({
    className = "",
    width = 120,
    height = 40
}: Biti9LogoProps) {
    return (
        <Image
            src="https://connect.biti9.com.br/logo_t.png"
            alt="BITI9 - Business IT Innovation"
            width={width}
            height={height}
            className={className}
            priority
        />
    );
}
