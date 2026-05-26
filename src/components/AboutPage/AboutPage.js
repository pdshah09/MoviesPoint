import React, { PureComponent } from 'react'
import { Container } from 'react-bootstrap';
import styles from './AboutPage.module.css';

class AboutPage extends PureComponent {
  render() {
    return (
      <div className={styles.AboutPage}>
        <Container className="mt-3">
          <h1>About</h1>
          <hr />
          <p>
            Search for movies by name. 
            Made with&nbsp;
            <a href="https://reactjs.org/" target="_blank" rel="noreferrer" >React.JS</a> and&nbsp;
            <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer" >TMDB Api</a>.  
          </p>
          <p>
            Developer:&nbsp;
            Param Shah

          </p>
        </Container>
      </div>
    )
  }
}


export default AboutPage;