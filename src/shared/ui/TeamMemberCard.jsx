import React from 'react';
import styled from 'styled-components';
import Text from '../ui/Text';
import Avatar from '../ui/Avatar';

const BP = { sm: 480 };

const Card = styled.div`
  width: f226px;
  height: 243px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  background: #fff;
  border: 1px solid #E7EBF6;
  border-radius: 12px;
  padding: 16px;
  gap: 12px;

  @media (max-width: ${BP.sm}px) {
    padding: 12px;
    gap: 10px;
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 4px;
`;

const IconBtn = styled.a`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid #E7EBF6;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #7C8493;
  text-decoration: none;
  transition: background .15s ease, color .15s ease, border-color .15s ease;

  &:hover,
  &:focus-visible {
    background: #F3F6FF;
    border-color: #D8E2F0;
    color: #4640DE;
    outline: none;
  }

  @media (max-width: ${BP.sm}px) {
    width: 26px;
    height: 26px;
    border-radius: 6px;
  }
`;

function InstagramIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 8.5A3.5 3.5 0 1 0 12 15.5A3.5 3.5 0 1 0 12 8.5Z" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H4.25V19.5H6.94V8.5ZM5.6 7.17C6.49 7.17 7.22 6.43 7.22 5.55C7.22 4.67 6.49 3.94 5.6 3.94C4.72 3.94 3.98 4.67 3.98 5.55C3.98 6.43 4.72 7.17 5.6 7.17ZM19.75 19.5H22.5V13.96C22.5 10.98 20.91 9.63 18.59 9.63C16.87 9.63 15.9 10.57 15.44 11.27H15.39V8.5H12.82V19.5H15.51V14.73C15.51 13.03 16.13 11.89 17.71 11.89C19.25 11.89 19.75 13.05 19.75 14.73V19.5Z" />
    </svg>
  );
}

export default function TeamMemberCard({ avatar, name, experience, insta, linkedin }) {
  return (
    <Card>
      <Avatar image={avatar} width="88px" height="88px" />

      <Text as="div" family="rubik" size={20} weight={700} color="#25324B">
        {name}
      </Text>

      <Text as="div" family="roboto" size={16} weight={400} color="#7C8493">
        Досвід роботи: {experience} {(experience > 1) ? 'роки' : 'рік'}
      </Text>

      {(insta || linkedin) && (
        <Socials>
          {insta && (
            <IconBtn href={insta} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon aria-hidden="true" />
            </IconBtn>
          )}
          {linkedin && (
            <IconBtn href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon aria-hidden="true" />
            </IconBtn>
          )}
        </Socials>
      )}
    </Card>
  );
}
