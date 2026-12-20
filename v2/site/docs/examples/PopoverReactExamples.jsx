import { useState } from "react";
import {
  ReactPopover,
  PopoverTrigger,
  PopoverTitle,
  PopoverContent,
} from "agnosticui-core/popover/react";
import { ReactButton } from "agnosticui-core/button/react";

// Simple SVG icon components
const MoreVertical = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="1"></circle>
    <circle cx="12" cy="5" r="1"></circle>
    <circle cx="12" cy="19" r="1"></circle>
  </svg>
);

const Menu = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

export default function PopoverReactExamples() {
  const [showCount, setShowCount] = useState(0);
  const [hideCount, setHideCount] = useState(0);

  const handleShow = () => {
    setShowCount(showCount + 1);
  };

  const handleHide = () => {
    setHideCount(hideCount + 1);
  };

  return (
    <section>
      <div className="mbe4">
        <h2>Basic Popover</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPopover>
          <PopoverTrigger>
            <button>Open Popover</button>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Popover Title</span>
          </PopoverTitle>
          <PopoverContent>
            <p>
              This is the popover content. You can put any content here
              including text, links, buttons, and more.
            </p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover>
          <PopoverTrigger>
            <ReactButton variant="primary">Button Trigger</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>User Information</span>
          </PopoverTitle>
          <PopoverContent>
            <p>Popovers can contain rich content and interactive elements.</p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover>
          <PopoverTrigger>
            <a
              href="#"
              style={{ textDecoration: "underline", cursor: "pointer" }}
              onClick={(e) => e.preventDefault()}
            >
              Link Trigger
            </a>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Link Popover</span>
          </PopoverTitle>
          <PopoverContent>
            <p>Popovers can be triggered from links too.</p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover>
          <PopoverTrigger>
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
              aria-label="More options"
            >
              <MoreVertical />
            </button>
          </PopoverTrigger>
          <PopoverTitle>
            <span>More Options</span>
          </PopoverTitle>
          <PopoverContent>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <button
                style={{
                  textAlign: "left",
                  padding: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                Edit
              </button>
              <button
                style={{
                  textAlign: "left",
                  padding: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                Share
              </button>
              <button
                style={{
                  textAlign: "left",
                  padding: "8px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--ag-error)",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                Delete
              </button>
            </div>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover>
          <PopoverTrigger>
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
              }}
              aria-label="Menu"
            >
              <Menu />
            </button>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Navigation Menu</span>
          </PopoverTitle>
          <PopoverContent>
            <nav
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <a
                href="#"
                style={{
                  padding: "8px",
                  textDecoration: "none",
                  color: "var(--ag-text-primary)",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                Home
              </a>
              <a
                href="#"
                style={{
                  padding: "8px",
                  textDecoration: "none",
                  color: "var(--ag-text-primary)",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                About
              </a>
              <a
                href="#"
                style={{
                  padding: "8px",
                  textDecoration: "none",
                  color: "var(--ag-text-primary)",
                  borderRadius: "var(--ag-radius-sm)",
                }}
              >
                Contact
              </a>
            </nav>
          </PopoverContent>
        </ReactPopover>
      </div>

      <div className="mbe4">
        <h2>Trigger Types</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPopover triggerType="click">
          <PopoverTrigger>
            <ReactButton>Click Trigger</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Click Popover</span>
          </PopoverTitle>
          <PopoverContent>
            <p>This popover opens when you click the button.</p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover triggerType="hover">
          <PopoverTrigger>
            <ReactButton variant="secondary">Hover Trigger</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Hover Popover</span>
          </PopoverTitle>
          <PopoverContent>
            <p>This popover opens when you hover over the button.</p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover triggerType="focus">
          <PopoverTrigger>
            <ReactButton variant="success">Focus Trigger</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Focus Popover</span>
          </PopoverTitle>
          <PopoverContent>
            <p>
              This popover opens when the button receives focus (keyboard
              navigation).
            </p>
          </PopoverContent>
        </ReactPopover>
      </div>

      <div className="mbe4">
        <h2>Placement Options</h2>
      </div>
      <div
        className="mbe4"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "auto auto auto",
          gap: "1rem",
          placeItems: "center",
          maxWidth: "275px",
          margin: "0 auto",
        }}
      >
        <div style={{ gridColumn: "2", gridRow: "1" }}>
          <ReactPopover placement="top">
            <PopoverTrigger>
              <ReactButton>Top</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span>Top Placement</span>
            </PopoverTitle>
            <PopoverContent>
              <p>Popover positioned above</p>
            </PopoverContent>
          </ReactPopover>
        </div>
        <div style={{ gridColumn: "3", gridRow: "2" }}>
          <ReactPopover placement="right">
            <PopoverTrigger>
              <ReactButton>Right</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span>Right Placement</span>
            </PopoverTitle>
            <PopoverContent>
              <p>Popover positioned to the right</p>
            </PopoverContent>
          </ReactPopover>
        </div>
        <div style={{ gridColumn: "2", gridRow: "3" }}>
          <ReactPopover placement="bottom">
            <PopoverTrigger>
              <ReactButton>Bottom</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span>Bottom Placement</span>
            </PopoverTitle>
            <PopoverContent>
              <p>Popover positioned below</p>
            </PopoverContent>
          </ReactPopover>
        </div>
        <div style={{ gridColumn: "1", gridRow: "2" }}>
          <ReactPopover placement="left">
            <PopoverTrigger>
              <ReactButton>Left</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span>Left Placement</span>
            </PopoverTitle>
            <PopoverContent>
              <p>Popover positioned to the left</p>
            </PopoverContent>
          </ReactPopover>
        </div>
      </div>
      <div className="mbe4">
        <h2>Rich Content</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPopover>
          <PopoverTrigger>
            <ReactButton variant="primary">User Profile</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>John Doe</span>
          </PopoverTitle>
          <PopoverContent>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "var(--ag-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  JD
                </div>
                <div>
                  <div style={{ fontWeight: "600" }}>John Doe</div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "var(--ag-text-secondary)",
                    }}
                  >
                    john@example.com
                  </div>
                </div>
              </div>
              <div
                style={{
                  paddingTop: "8px",
                  borderTop: "1px solid var(--ag-border)",
                }}
              >
                <ReactButton variant="primary" style={{ width: "100%" }}>
                  View Profile
                </ReactButton>
              </div>
            </div>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover>
          <PopoverTrigger>
            <ReactButton variant="secondary">Add Comment</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>New Comment</span>
          </PopoverTitle>
          <PopoverContent>
            <form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                minWidth: "250px",
              }}
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "14px",
                  }}
                >
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid var(--ag-border)",
                    borderRadius: "var(--ag-radius-sm)",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "14px",
                  }}
                >
                  Comment
                </label>
                <textarea
                  placeholder="Your comment"
                  rows="3"
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid var(--ag-border)",
                    borderRadius: "var(--ag-radius-sm)",
                    resize: "vertical",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <ReactButton variant="primary" type="submit">
                Submit
              </ReactButton>
            </form>
          </PopoverContent>
        </ReactPopover>
      </div>

      <div className="mbe4">
        <h2>Without Close Button</h2>
      </div>
      <div className="stacked-mobile mbe4">
        <ReactPopover showCloseButton={false}>
          <PopoverTrigger>
            <ReactButton>No Close Button</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Title Only</span>
          </PopoverTitle>
          <PopoverContent>
            <p>This popover has no close button. Click outside to close.</p>
          </PopoverContent>
        </ReactPopover>
        <ReactPopover arrow={false}>
          <PopoverTrigger>
            <ReactButton variant="secondary">No Arrow</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Popover Without Arrow</span>
          </PopoverTitle>
          <PopoverContent>
            <p>This popover doesn't have an arrow pointing to the trigger.</p>
          </PopoverContent>
        </ReactPopover>
      </div>

      <div className="mbe4">
        <h2>Event Handling</h2>
        <p className="mbs2 mbe3">
          Listen to show and hide events to track when the popover opens and
          closes.
        </p>
        <div
          style={{
            marginBottom: "16px",
            padding: "12px",
            background: "var(--ag-background-secondary)",
            borderRadius: "var(--ag-radius-md)",
            border: "1px solid var(--ag-border)",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <div>
              <strong>Show count:</strong> {showCount}
            </div>
            <div>
              <strong>Hide count:</strong> {hideCount}
            </div>
          </div>
        </div>
        <ReactPopover onShow={handleShow} onHide={handleHide}>
          <PopoverTrigger>
            <ReactButton variant="primary">Toggle Popover</ReactButton>
          </PopoverTrigger>
          <PopoverTitle>
            <span>Event Tracking</span>
          </PopoverTitle>
          <PopoverContent>
            <p>Open and close this popover to see the event counts above.</p>
          </PopoverContent>
        </ReactPopover>
      </div>

      <div className="mbe4">
        <h2>CSS Shadow Parts Customization</h2>
        <p className="mbs2 mbe3">
          Use CSS Shadow Parts to customize the popover's appearance without
          affecting the component's internal styling. One drawback is that the
          arrow part can be tricky to style due to its border-based
          implementation so we hide it in these examples.
        </p>
        <div className="stacked-mobile">
          <ReactPopover className="custom-popover-gradient">
            <PopoverTrigger>
              <ReactButton variant="primary">Gradient Popover</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span style={{ color: "white" }}>Customized Style</span>
            </PopoverTitle>
            <PopoverContent>
              <div style={{ color: "white" }}>
                <p>
                  This popover has been customized with CSS Shadow Parts for a
                  gradient background!
                </p>
              </div>
            </PopoverContent>
          </ReactPopover>
          <ReactPopover className="custom-popover-success">
            <PopoverTrigger>
              <ReactButton variant="success">Success Popover</ReactButton>
            </PopoverTrigger>
            <PopoverTitle>
              <span style={{ color: "white" }}>Success Theme</span>
            </PopoverTitle>
            <PopoverContent>
              <div style={{ color: "white" }}>
                <p>A success-themed popover with custom styling.</p>
              </div>
            </PopoverContent>
          </ReactPopover>
        </div>
      </div>
    </section>
  );
}
