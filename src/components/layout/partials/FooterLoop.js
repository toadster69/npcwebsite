import React from 'react';
import classNames from 'classnames';
import { motion } from 'framer-motion';

const FooterLoop = ({
  className,
  ...props
}) => {

  const classes = classNames(
    'footer-nav footer-loop-nav',
    className
  );

  return (
    <nav
      {...props}
      className={classes}
    >
      <div className='footer-loop'>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: '-100%' }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: 'linear'
        }}
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
        }}
      >
        HOW ARE YOU?
        FREE WILL IS A SKEM,      
        HOW TO GET ROLE?    
        WHERE ARE MY 5$?
      </motion.div>
    </div>
    </nav>
  );
}

export default FooterLoop;