import { createRoot } from "react-dom/client"
import { Button } from "./button"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "./tooltip"
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle } from "./popover"
import "./index.css"

createRoot(document.querySelector("main")!).render(
  <>
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Save</Button>} />
        <TooltipContent>Save your changes</TooltipContent>
      </Tooltip>
    </TooltipProvider>
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Share</Button>} />
      <PopoverContent side="bottom"><PopoverTitle>Share this page</PopoverTitle></PopoverContent>
    </Popover>
    <Button render={<a href="/docs" />} ref={node => { if (node) node.dataset.ref = "attached" }}>
      Read docs
    </Button>
  </>
)
