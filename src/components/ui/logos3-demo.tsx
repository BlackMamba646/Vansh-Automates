import { Logos3 } from "@/components/ui/logos3"
import { Sparkles, Layers, Hexagon, Command, Component, Infinity as InfinityIcon, Dribbble } from "lucide-react"

export function Logos3Demo() {
    const customLogos = [
        {
            id: "logo-1",
            description: "Revoltcare",
            icon: <img src="https://revoltcare.com.au/wp-content/uploads/2025/01/Revoltcare-logo.png" alt="Revoltcare" className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" />
        },
        { id: "logo-2", description: "Collaborate Solutions", icon: <Sparkles className="h-8 w-auto text-neutral-400" /> },
        {
            id: "logo-3",
            description: "Savante Realty",
            icon: <img src="/savante.png" alt="Savante Realty" className="h-[76px] w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" />
        },
        { id: "logo-4", description: "IWA Properties", icon: <Hexagon className="h-8 w-auto text-neutral-400" /> },
        { id: "logo-5", description: "Fresenius", icon: <Command className="h-8 w-auto text-neutral-400" /> },
        { id: "logo-6", description: "NXStage", icon: <Component className="h-8 w-auto text-neutral-400" /> },
        { id: "logo-7", description: "LaRosa", icon: <InfinityIcon className="h-8 w-auto text-neutral-400" /> },
        { id: "logo-8", description: "Sabarish Media Corp", icon: <Dribbble className="h-8 w-auto text-neutral-400" /> }
    ]

    return <Logos3 logos={customLogos} />;
}
