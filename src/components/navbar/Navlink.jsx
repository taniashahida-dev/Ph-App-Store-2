"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navlink = ({href,children}) => {
    // console.log(href,children)
const path = usePathname()
console.log(path)
    return (
        <div>
            <Link href={href} className={`pb-2 text-lg ${href==path?"text-purple-500 border-b border-purple-500":""}`}>{children}</Link>
        </div>
    );
};

export default Navlink;