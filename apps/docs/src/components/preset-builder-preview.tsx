"use client"

import { Fragment, useState } from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/ui/button"
import { StatCard, StatCardLabel, StatCardValue, StatCardFooter, StatCardTrend } from "@/kit/stat-card"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Item, ItemGroup, ItemSeparator, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions } from "@/components/ui/item"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem } from "@/components/ui/combobox"
import { DatePicker } from "@/kit/date-picker"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider"
import { InputOTP } from "@/components/ui/input-otp"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTab, TabsPanel } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"

const revenue = [["June", "$10,750"], ["July", "$17,400"], ["August", "$14,080"], ["September", "$21,500"], ["October", "$15,870"], ["November", "$24,580"]]
const projectTypes = ["Website", "Product design", "Research", "Internal tool"]
const activity = [
  { icon: "↗", name: "Website redesign", detail: "Design · Studio workspace", date: "Just now", amount: "+$2,400" },
  { icon: "◇", name: "Pro subscription", detail: "Billing · Monthly plan", date: "Today", amount: "−$24" },
  { icon: "+", name: "New team member", detail: "Team · Alex joined", date: "Yesterday", amount: "" },
  { icon: "✓", name: "Mobile app launch", detail: "Project · Completed", date: "Nov 8", amount: "+$8,200" },
]

export function PresetBuilderPreview() {
  const [created, setCreated] = useState("")
  const [invited, setInvited] = useState(false)
  const [projectSection, setProjectSection] = useState<"details" | "preferences">("details")
  return <div className="builder-card-grid">
    <div className="builder-card-column">
      <StatCard className="builder-card"><StatCardLabel>Monthly revenue</StatCardLabel><StatCardValue>$24,580</StatCardValue><StatCardFooter><StatCardTrend direction="up">+18.6%</StatCardTrend><span>compared with last month</span></StatCardFooter></StatCard>
      <Card className="builder-card"><CardHeader><CardTitle>Revenue by month</CardTitle><CardDescription>Your last six months, at a glance.</CardDescription></CardHeader><CardContent><Table density="compact"><TableHeader><TableRow><TableHead>Month</TableHead><TableHead className="text-end">Revenue</TableHead></TableRow></TableHeader><TableBody>{revenue.map(([month, amount]) => <TableRow key={month}><TableCell>{month}</TableCell><TableCell className="text-end tabular-nums">{amount}</TableCell></TableRow>)}</TableBody></Table></CardContent><CardFooter><Button className="w-full" render={<a href="#builder-activity" />}>View activity</Button></CardFooter></Card>
      <Card className="builder-card"><CardHeader><CardTitle>Notifications</CardTitle><CardDescription>Stay in the loop, on your terms.</CardDescription></CardHeader><CardContent className="grid gap-5">{[["Product updates", "News about things we're building.", true], ["Weekly digest", "A little less inbox, a little more focus.", false], ["Security alerts", "Keep your account protected.", true]].map(([title, description, checked]) => <Label className="builder-switch-row" key={String(title)}><span><strong>{title}</strong><small>{description}</small></span><Switch defaultChecked={Boolean(checked)} /></Label>)}</CardContent></Card>
      <Card className="builder-card"><CardHeader><CardTitle>Your team</CardTitle><CardDescription>Good things happen together.</CardDescription></CardHeader><CardContent><div className="builder-avatar-row">{["AM", "JL", "SK", "CR"].map(name => <Avatar key={name}><AvatarFallback>{name}</AvatarFallback></Avatar>)}<span>+2 more</span></div><p className="builder-preview-muted">Six people. One shared workspace.</p></CardContent><CardFooter><Dialog><DialogTrigger render={<Button variant="outline" className="w-full">Invite a teammate</Button>} /><DialogContent><DialogHeader><DialogTitle>Invite a teammate</DialogTitle><DialogDescription>Try a dialog with your custom colors and corners.</DialogDescription></DialogHeader><form onSubmit={event => { event.preventDefault(); setInvited(true) }}><Label className="builder-form-field">Email address<Input aria-label="Teammate email" type="email" placeholder="alex@studio.com" required /></Label><DialogFooter><DialogClose render={<Button variant="outline">Cancel</Button>} /><Button type="submit">Send invitation</Button></DialogFooter><p className="builder-preview-muted" role="status">{invited ? "Preview invitation sent. No email was delivered." : ""}</p></form></DialogContent></Dialog></CardFooter></Card>
    </div>
    <div className="builder-card-column">
      <Card className="builder-card">
        <CardHeader><CardTitle>Create a project</CardTitle><CardDescription>A fresh start for your next big idea.</CardDescription></CardHeader>
        <form
          onInvalid={event => {
            const firstInvalidField = event.currentTarget.querySelector("input:invalid, select:invalid, textarea:invalid")
            if (event.target !== firstInvalidField) return
            const section = firstInvalidField.closest("[data-project-section]")?.getAttribute("data-project-section")
            if ((section === "details" || section === "preferences") && section !== projectSection) {
              // Reveal the first invalid field before native validation tries to focus it.
              flushSync(() => setProjectSection(section))
            }
          }}
          onSubmit={event => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            setCreated(String(data.get("name")))
          }}
        >
          <CardContent>
            <Tabs value={projectSection} onValueChange={value => {
              if (value === "details" || value === "preferences") setProjectSection(value)
            }} className="gap-5">
              <TabsList aria-label="Project form sections">
                <TabsTab value="details">Details</TabsTab>
                <TabsTab value="preferences">Preferences</TabsTab>
              </TabsList>
              <TabsPanel value="details" data-project-section="details" keepMounted className="grid grid-cols-1 gap-5">
                <Label className="builder-form-field">Project name<Input name="name" placeholder="e.g. Website redesign" required /></Label>
                <div className="builder-form-field">
                  <Label htmlFor="preview-project-workspace">Workspace</Label>
                  <Select name="workspace" defaultValue="studio" items={[{ value: "studio", label: "Studio workspace" }, { value: "personal", label: "Personal projects" }]}>
                    <SelectTrigger id="preview-project-workspace" aria-label="Workspace"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="studio">Studio workspace</SelectItem><SelectItem value="personal">Personal projects</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="builder-form-field">
                  <Label htmlFor="preview-project-type">Project type</Label>
                  <Combobox name="projectType" items={projectTypes}>
                    <ComboboxInput id="preview-project-type" className="min-w-0" placeholder="Search project types" showClear />
                    <ComboboxContent>
                      <ComboboxEmpty>No project types found.</ComboboxEmpty>
                      <ComboboxList>{(type: string) => <ComboboxItem key={type} value={type}>{type}</ComboboxItem>}</ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </div>
                <div className="builder-form-field">
                  <Label htmlFor="preview-project-target-date">Target date</Label>
                  <DatePicker id="preview-project-target-date" name="targetDate" />
                </div>
                <Label className="builder-form-field">Description<Textarea name="description" placeholder="What are you working on?" rows={3} /></Label>
              </TabsPanel>
              <TabsPanel value="preferences" data-project-section="preferences" keepMounted className="grid grid-cols-1 gap-5">
                <div className="builder-form-field">
                  <span id="preview-project-priority" className="text-sm font-medium">Priority</span>
                  <RadioGroup name="priority" aria-labelledby="preview-project-priority" defaultValue="normal" className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {[["low", "Low"], ["normal", "Normal"], ["high", "High"]].map(([value, label]) => {
                      const id = `preview-project-priority-${value}`
                      return <div key={value} className="flex items-center gap-2">
                        <RadioGroupItem id={id} value={value} />
                        <Label htmlFor={id} className="font-normal">{label}</Label>
                      </div>
                    })}
                  </RadioGroup>
                </div>
                <div className="grid gap-3">
                  <Label className="builder-checkbox-row"><Checkbox defaultChecked name="private" />Keep this project private</Label>
                  <Label className="flex items-center gap-2"><Switch name="notifyUpdates" />Notify me about updates</Label>
                </div>
                <div>
                  <Slider name="budget" defaultValue={2500} min={500} max={10000} step={100} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}>
                    <div className="builder-usage-label">
                      <SliderLabel>Project budget</SliderLabel>
                      <SliderValue className="font-medium text-foreground" />
                    </div>
                  </Slider>
                  <div className="builder-slider-range"><span>$500</span><span>$10,000</span></div>
                </div>
                <div className="builder-form-field">
                  <Label htmlFor="preview-project-access-code">Project access code</Label>
                  <InputOTP id="preview-project-access-code" name="accessCode" length={4} autoComplete="off" describedBy="preview-project-access-code-help" />
                  <p id="preview-project-access-code-help" className="text-sm text-muted-foreground">Optional, 4 digits.</p>
                </div>
              </TabsPanel>
            </Tabs>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-3">
            <Button type="submit" className="w-full">Create project</Button>
            <span className="builder-form-status" role="status">{created ? `“${created}” created in this preview.` : "You can change these settings later."}</span>
          </CardFooter>
        </form>
      </Card>
      <Card className="builder-card"><CardHeader><div className="builder-card-title-row"><CardTitle>Workspace usage</CardTitle><Badge variant="outline">Pro plan</Badge></div><CardDescription>Room for everything you're building.</CardDescription></CardHeader><CardContent className="grid gap-6">{[["Storage", "6.4 GB of 10 GB", 64], ["Projects", "8 of 20 active", 40], ["Team members", "6 of 10 seats", 60]].map(([label, detail, value]) => <div key={label}><div className="builder-usage-label"><span>{label}</span><small>{detail}</small></div><Progress value={Number(value)} aria-label={String(label)} /></div>)}</CardContent><CardFooter><span className="builder-preview-muted">Your plan renews on December 1.</span></CardFooter></Card>
      <Card className="builder-card"><CardHeader><CardTitle>Spending limit</CardTitle><CardDescription>A little peace of mind for your budget.</CardDescription></CardHeader><CardContent><Slider defaultValue={2500} min={500} max={10000} step={100}><div className="builder-usage-label"><SliderLabel>Monthly budget</SliderLabel><strong>$<SliderValue /></strong></div></Slider><div className="builder-slider-range"><span>$500</span><span>$10,000</span></div></CardContent></Card>
    </div>
    <div className="builder-card-column">
      <Card className="builder-card"><CardHeader><Badge className="w-fit">BUILT FOR WHAT'S NEXT</Badge><CardTitle>A little more possibility.</CardTitle><CardDescription>All the tools you need to bring your best work to life.</CardDescription></CardHeader><CardContent><div className="builder-plan-price">$24<span>/ member, monthly</span></div><ul className="builder-feature-list"><li><span>✓</span> Unlimited projects and history</li><li><span>✓</span> Shared libraries and resources</li><li><span>✓</span> Priority support, whenever you need it</li></ul></CardContent><CardFooter><Button className="w-full" variant="secondary" render={<a href="#builder-settings" />}>Explore your workspace <span aria-hidden="true">↗</span></Button></CardFooter></Card>
      <Card className="builder-card" id="builder-activity"><CardHeader><CardTitle>Recent activity</CardTitle><CardDescription>The latest from your workspace.</CardDescription></CardHeader><CardContent><ItemGroup>{activity.map((item, index) => <Fragment key={item.name}>{index > 0 && <ItemSeparator />}<Item render={<li />} size="sm"><ItemMedia variant="icon" aria-hidden="true">{item.icon}</ItemMedia><ItemContent><ItemTitle>{item.name}</ItemTitle><ItemDescription>{item.detail}</ItemDescription></ItemContent><ItemActions className="flex-col items-end text-xs"><span>{item.amount}</span><span className="text-muted-foreground">{item.date}</span></ItemActions></Item></Fragment>)}</ItemGroup></CardContent></Card>
      <Card className="builder-card" id="builder-settings"><CardHeader><CardTitle>Workspace settings</CardTitle><CardDescription>A space that feels like you.</CardDescription></CardHeader><CardContent><Tabs defaultValue="general"><TabsList aria-label="Workspace settings"><TabsTab value="general">General</TabsTab><TabsTab value="members">Members</TabsTab></TabsList><TabsPanel value="general" className="mt-5 grid gap-4"><Label className="builder-form-field">Workspace name<Input defaultValue="Studio workspace" /></Label><div className="builder-form-field"><Label htmlFor="preview-workspace-visibility">Default visibility</Label><Select defaultValue="team" items={[{ value: "team", label: "Everyone on the team" }, { value: "private", label: "Only me" }]}><SelectTrigger id="preview-workspace-visibility" aria-label="Default visibility"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="team">Everyone on the team</SelectItem><SelectItem value="private">Only me</SelectItem></SelectContent></Select></div></TabsPanel><TabsPanel value="members" className="mt-5"><Item size="sm"><ItemMedia><Avatar><AvatarFallback>AM</AvatarFallback></Avatar></ItemMedia><ItemContent><ItemTitle>Alex Morgan</ItemTitle><ItemDescription>alex@studio.com</ItemDescription></ItemContent><ItemActions><Badge variant="outline">Owner</Badge></ItemActions></Item></TabsPanel></Tabs></CardContent></Card>
    </div>
  </div>
}
