import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../profileUser.scss';

function ListItem({ patch, icon, text }) {
    const location = useLocation();
    const isActive = location.pathname.startsWith(`/user-profile${patch}`);

    return (
        <Link to={`/user-profile${patch}`} className="text-decoration-none">
            <li className={`list-group-item ${isActive ? 'active-profile' : ''}`}>
                <div className='d-flex align-items-center'>
                    <i className={`fas ${icon}`}></i>
                    <span className='d-none d-md-block'>{text}</span>
                </div>
                <i className="fas fa-chevron-right d-none d-md-block"></i>
            </li>
        </Link>
    );
}

export default ListItem;
