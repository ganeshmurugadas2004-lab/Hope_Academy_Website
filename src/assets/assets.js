import logo from './mylogo.png'
import logo_dark from './logo_dark.svg'
import cross_icon from './cross_icon.svg'
import menu_icon from './menu_icon.svg'
import star_icon from './star_icon.svg'
import left_arrow from './left_arrow.svg'
import right_arrow from './right_arrow.svg'
import header_img from './header_img.png'
import brand_img from './brand_img.png'
import project_img_1 from './spoken_english.jpg'
import project_img_2 from './spoken_hindi.jpg'
import project_img_3 from './tally.jpg'
import project_img_4 from './gst.jpg'
import project_img_5 from './ielts.jpg'
import project_img_6 from './overseas.jpg'
import profile_img_1 from './profile_img_1.png'
import profile_img_2 from './profile_img_2.png'
import profile_img_3 from './profile_img_3.png'
import eng_img from './english.png'
import hin_img from './hindi.jpg'
import tally_img from'./tally.png'
import gst_img from'./gst.png'
import ielts_img from './ilets.png'
import consultancy_img from './consult.png'

export const assets = {
    logo,
    logo_dark,
    cross_icon,
    menu_icon,
    star_icon,
    header_img,
    brand_img,
    project_img_1,
    project_img_2,
    project_img_3,
    project_img_4,
    left_arrow,
    right_arrow,
    eng_img,
    hin_img,
    tally_img,
    gst_img,
    ielts_img,
    consultancy_img
}

export const projectsData = [
    {
      title: "Spoken English",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_1,
      link:"/spoken-english"
    },
    {
      title: "Spoken Hindi",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_2,
      link:"/spoken-hindi"
    },
    {
      title: "Tally Classes",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_3,
      link:"/tally"
    },
    {
      title: "GST Classes",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_4,
      link:"/gst"
    },
    {
      title: "Overseas Study Consultancy",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_5,
      link:"/ielts"
    },
    {
      title: "IELTS, TOEFL Classes",
      mode: "Online, Offline",
      location: "Tiruppur",
      image: project_img_6,
      link:"/consultancy"
    },
    
  ];

  export const testimonialsData = [
    {
        name: "Ganesh Ram M",
        title: "Spoken English",
        image: profile_img_1,
        alt: "Portrait of Donald Jackman",
        rating: 5,
        text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
    },
    {
        name: "Gokila",
        title: "Spoken Hindi",
        image: profile_img_2,
        alt: "Portrait of Richard Nelson",
        rating: 4,
        text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
    },
    {
        name: "James Anderson",
        title: "Tally",
        image: profile_img_3,
        alt: "Portrait of James Washington",
        rating: 5,
        text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
    }
];