import Hero from "./Hero"; import Story from "./Story"; import Hosts from "./Hosts"; import Events from "./Events"; import Venue from "./Venue";
import GallerySec from "./GallerySec"; import Scratch from "./Scratch"; import CountdownSec from "./CountdownSec"; import RsvpSec from "./RsvpSec"; import Footer from "./Footer";
import Families from "./Families";
import Transition from "../components/Transition";
// type -> component. Add your own custom section here and use its `type` in invitation.config.js -> sections.
export const SECTIONS = { hero: Hero, story: Story, hosts: Hosts, events: Events, venue: Venue, gallery: GallerySec, scratch: Scratch, countdown: CountdownSec, rsvp: RsvpSec, footer: Footer, transition: Transition, families: Families };
