import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef, forwardRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
  top?: string;
  delay?: number;
}

const AnimatedText = forwardRef<HTMLElement, AnimatedTextProps>(
  ({ as: Tag = 'p', className = '', children, top = '100', delay = 0 }, ref) => {
    const innerRef = useRef<HTMLElement | null>(null);
    const combinedRef = (node: HTMLElement) => {
      innerRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    useEffect(() => {
      if (!innerRef.current) return;
      const letters = innerRef.current.querySelectorAll('.hero__about-letter');
      gsap.set(letters, {
        opacity: 0,
        filter: 'blur(0.2rem)',
      });

      const trigger = ScrollTrigger.create({
        trigger: innerRef.current,
        start: `top ${top}%`,
        toggleActions: 'play none none none',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            letters,
            {
              filter: 'blur(0.2rem)',
              opacity: 0,
            },
            {
              filter: 'blur(0rem)',
              opacity: 1,
              duration: 0.5,
              delay: delay,
              ease: 'power3.in',
              stagger: 0.05,
            }
          );
        },
      });
      return () => {
        trigger.kill();
      };
    }, [delay, top]);

    const renderAnimatedText = (content: React.ReactNode) => {
      if (typeof content === 'string') {
        return content.split(' ').map((word, wIdx) => (
          <span key={wIdx} className="hero__about-word">
            {word.split('').map((letter, lIdx) => (
              <span key={lIdx} className="hero__about-letter">{letter}</span>
            ))}{' '}
          </span>
        ));
      }
      return content;
    };

    return (
      React.createElement(Tag, {
        ref: combinedRef,
        className: className
      }, React.Children.map(children, renderAnimatedText))
    );
  }
);

AnimatedText.displayName = 'AnimatedText';

export default AnimatedText;
