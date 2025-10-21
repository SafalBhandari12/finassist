import React from "react";
import { Phone, FileText, Globe } from "lucide-react";
import type { Organization } from "../types";

interface HeaderProps {
  organization: Organization;
}

const Header: React.FC<HeaderProps> = ({ organization }) => {
  return (
    <header className='bg-brutal-white border-b-5 border-brutal-black shadow-brutal-lg'>
      <div className='container mx-auto px-6 py-8'>
        <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8'>
          {/* Logo and Company Name */}
          <div className='flex items-center gap-6'>
            <div className='w-24 h-24 bg-brutal-primary border-4 border-brutal-black shadow-brutal-md flex items-center justify-center transform rotate-2'>
              <span className='font-brutal text-3xl font-black text-brutal-black -rotate-2'>
                {organization.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className='font-brutal text-4xl lg:text-6xl font-black tracking-tight text-brutal-black transform -skew-x-2'>
                {organization.name}
              </h1>
              <p className='font-mono text-base text-brutal-gray-700 mt-2 font-bold uppercase'>
                EST. {new Date(organization.createdAt).getFullYear()} •
                PROFESSIONAL E-COMMERCE
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className='flex flex-col lg:items-end gap-4'>
            <div className='flex flex-wrap items-center gap-3'>
              <div className='bg-brutal-secondary text-brutal-white px-4 py-3 border-3 border-brutal-black shadow-brutal flex items-center gap-3 font-mono font-bold'>
                <Phone className='w-5 h-5' />
                <span>{organization.contact}</span>
              </div>
              <div className='bg-brutal-white text-brutal-black px-4 py-3 border-3 border-brutal-black shadow-brutal font-mono font-bold'>
                <FileText className='w-5 h-5 inline mr-2' />
                PAN: {organization.pan}
              </div>
            </div>
            {organization.vat && (
              <div className='bg-brutal-accent text-brutal-black px-4 py-3 border-3 border-brutal-black shadow-brutal-primary font-mono font-black uppercase transform -rotate-1'>
                VAT: {organization.vat}
              </div>
            )}
            {organization.domain && (
              <a
                href={organization.domain.trim()}
                target='_blank'
                rel='noopener noreferrer'
                className='bg-brutal-success text-brutal-black px-4 py-3 border-3 border-brutal-black shadow-brutal flex items-center gap-2 font-mono font-bold hover:transform hover:translate-x-1 hover:translate-y-1 hover:shadow-brutal-sm transition-all duration-100'
              >
                <Globe className='w-5 h-5' />
                <span>VISIT WEBSITE</span>
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        {organization.description && (
          <div className='mt-12 p-8 bg-brutal-white border-4 border-brutal-black shadow-brutal-lg transform rotate-1'>
            <div className='flex items-start gap-4'>
              <div className='w-4 h-4 bg-brutal-error border-2 border-brutal-black mt-2 flex-shrink-0 transform rotate-45'></div>
              <p className='font-sans text-lg leading-relaxed text-brutal-black font-medium -rotate-1'>
                {organization.description.replace(/\\/g, "")}
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
