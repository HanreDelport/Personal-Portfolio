import TagList from './TagList'
import interestsIcon from '../assets/icons/interests.png'
import dislikesIcon from '../assets/icons/dislikes.png'
import './Beyond.css'
import './ItemGrid.css'

const HOBBIES = ['Theatre Plays', 'Golf', 'Gym', 'Padel', 'Gaming']
const DISLIKES = ['slow-internet', 'tangled-wires', 'pessimists', 'wet-socks']

function Beyond() {
  return (
    <>
      <div className="beyond-grid">
        {/* wrappers get GSAP's transform; the panels inside get the hover */}
        <div className="beyond-item">
          <article className="item-panel">
            <header className="item-panel-header">
              <img src={interestsIcon} alt="" className="item-panel-icon" />
              <h4 className="item-panel-title">Hobbies</h4>
            </header>
            <div className="item-panel-body">
              <TagList tags={HOBBIES} color="purple" />
            </div>
          </article>
        </div>

        <div className="beyond-item">
          <article className="item-panel">
            <header className="item-panel-header">
              <img src={dislikesIcon} alt="" className="item-panel-icon" />
              <h4 className="item-panel-title">.gitignore</h4>
            </header>
            <ol className="gitignore" aria-label="Things I dislike">
              <li className="gi-comment"># things I'd rather avoid</li>
              {DISLIKES.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </>
  )
}

export default Beyond