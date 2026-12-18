import MegaMenu from "@/app/reactedge/widgets/MegaMenu";
import Usp from "@/app/reactedge/widgets/Usp";
import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
    return (
        <header className="w-full max-w-7xl mx-auto">
            <Usp />
            <section className="flex min-h-20 items-center justify-between gap-6 border-b bg-card px-6">
                <Link href="/" aria-label="French Together — Home">
                    <Image
                        src="/frenchtutor.svg"
                        alt="Café French Club — Learn. Speak. Connect."
                        width={240}
                        height={85}
                        className="h-auto w-[200px]"
                        loading="eager"
                    />
                </Link>

                <MegaMenu />
            </section>
        </header >
    );
}
