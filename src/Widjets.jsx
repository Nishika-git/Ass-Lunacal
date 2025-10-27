import "./Widjets.css";
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { FaCircleLeft } from "react-icons/fa6";
import { FaCircleRight } from "react-icons/fa6";
import { FaCircleQuestion } from "react-icons/fa6";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
export default function Widjets() {
    return (
        <div className="min-h-screen bg-[#1e1e1e] flex gap-6 p-6 ">
            {/* Left Box - 50% width */}
            <div className="w-[42rem] h-[550px] bg-gray-500 rounded-xl border border-blue-360 text-center flex items-center justify-center frst-box">
            </div>

            {/* Right Column - 50% width */}
            <div className="w-[38rem] flex flex-col gap-6 ">
                <div className="h-[236px]  rounded-xl border border-gray-800 text-center flex-left align-left  second-box"><br></br>
                    <FaCircleQuestion size={20} color="gray" className="quesMark" />
                    <Button className="bg-gray-300 px-4 py-2 border-mr-2 rounded border-gray-400 hover:bg-grey-400">About me</Button>
                    <Button className="bg-gray-300 px-4 py-2 border-mr-2 rounded border-gray-400 hover:bg-grey-400">Experiences</Button>
                    <Button className="bg-gray-300 px-4 py-2 border-mr-2 rounded border-gray-400 hover:bg-grey-400">Recommended</Button>

                    <br></br><br></br>
                    <p className="second-box text-white align-left">Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati vero, quia accusamus tempore impedit reiciendis ullam optio, quod maxime ipsa quibusdam numquam voluptates rerum exercitationem minus, officiis illo odio laudantium quod maxime ipsa quibusdam numquam voluptates rerum exercitationem minus, officiis illo odio laudantium !</p>
                </div>
                <hr></hr>
                <div className="h-[250px]  rounded-xl border border-gray-800 text-center flex-left align-left  second-box">
                    <FaCircleQuestion size={20} color="gray" className="quesMark" />
                    <button className="p-4">Gallery</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  
                    <button className="p-1">+ Add image</button>
 
                    
                    <FaCircleLeft size={25} color="gray"  className="arrow-btn1" />&nbsp;
                    <FaCircleRight size={25} color="gray" className="arrow-btn" />
                    
                </div>
                <hr></hr>
            </div>
        </div>
    );
}
