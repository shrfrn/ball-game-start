# Ball Game - Make it Better!

## 1. Click Counter for Each Ball
- Add a separate counter variable for each ball.
- On every click, increment that ball's counter.
- Add a **span inside each ball** to display its click count.
- Update the span's text on every click.

## 2. Ball 2 as a Global Enable/Disable Switch
- Introduce a global boolean: `isEnabled = false`.
- Ball 2 toggles this value between **true** and **false**.
- In every other ball’s click function, exit early if `isEnabled` is false.

## 3. Ball 3 Input Validation + Clamping
- After calling `prompt()`, validate:
  - If empty or not a number → ignore and alert the user.
- Clamp final value: if the size entered by the user is larger than 600 or smaller than 50 clamp it -
  - Min size: **50**
  - Max size: **600**
- If the size has been clamped, log the requested and clamped sizes to the console like this:
```
User entered: 700. Clamped down to 600.
```
or:
```
User entered: 10. Clamped up to 50.
```
- Resize the ball to the clamped number.

## 4. Ball 4 Grow/Shrink Color Change
- When growing → set color to **green**.
- When shrinking → set color to **purple**.
- Use the existing `ball4SizeStep` sign to determine the direction.

## 5. Ball 4 Step Size Button
- Add a button under Ball 4.
- On click:
  - Use `prompt()` to ask for a new step size.
  - Validate it the same as Ball 3 input (must be a positive number).
  - Update `ball4SizeStep`.
- Inside the button, add a **span** showing the current step size.
