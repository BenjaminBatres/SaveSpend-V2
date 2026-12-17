import { FaCarAlt } from "react-icons/fa"
import { FaGraduationCap, FaHouse, FaPlane, FaRegCreditCard } from "react-icons/fa6"
import { HiOutlineShieldCheck } from "react-icons/hi"
import { IoBag } from "react-icons/io5"
import { LuHeartPulse, LuLaptop } from "react-icons/lu"
import { GiPartyPopper } from "react-icons/gi";
import { BsPiggyBankFill } from "react-icons/bs"
import { TiCreditCard } from "react-icons/ti";
import { BiDollarCircle } from "react-icons/bi";

type TSavingsCategory = {
    name: string
    icon: React.ReactNode
    color: string
    background: string
}

export const savingsGoalsCategories: TSavingsCategory[] = [
    {
    name: "Emergency Fund",
    icon: <HiOutlineShieldCheck /> ,
    background: "#FFF0E5",
    color: "#C56A32",
  },
  {
    name: "Travel & Vacation",
    icon: <FaPlane />,
    background: "#E6F0FF",
    color: "#4776C5",
  },
  {
    name: "Car & Transportation",
    icon: <FaCarAlt />,
    background: "#E8F3F4",
    color: "#397F83",
  },
  {
    name: "Home & Housing",
    icon: <FaHouse />,
    background: "#F0E9FF",
    color: "#8055C9",
  },
  {
    name: "Technology & Gadgets",
    icon: <LuLaptop />,
    background: "#E6F0FF",
    color: "#526DB5",
  },
  {
    name: "Education",
    icon: <FaGraduationCap />,
    background: "#EAEAFF",
    color: "#6265B8",
  },
  {
    name: "Health & Wellness",
    icon: <LuHeartPulse />,
    background: "#FDEBEC",
    color: "#C45B65",
  },
  {
    name: "Shopping",
    icon: <IoBag />,
    background: "#FCEAF2",
    color: "#C05283",
  },
  {
    name: "Wedding & Events",
    icon: <GiPartyPopper />,
    background: "#FFF0E5",
    color: "#C56A32",
  },
  {
    name: "Retirement",
    icon: <BsPiggyBankFill />,
    background: "#E5F7EE",
    color: "#25865B",
  },
  {
    name: "Debt & Repayment",
    icon: <FaRegCreditCard />,
    background: "#FFF6D9",
    color: "#A47A18",
  },
  {
    name: "Other",
    icon: <BiDollarCircle />,
    background: "#F0EDF4",
    color: "#746B83",
  },
]