# AI Prompt Template - Debugging

## Problem Description

(What is broken? What is ht error message?)

## Hypothesis

(What do you think might be wrong?)

## Code Snippet

(Paste teh minimal reproducable example.)

## Expected Behavior

(What should happen)

## Verification Plan

1. AI suggests debugging steps.
2. I test them manually.
3. I confirm in notes

### Example Prompt

> I'm debugging a JavaScript DOM error:
> "Cannot read properties of null (reading 'innerText')"
> Here's my code:
> ```js
> document.getElementById("title").innerText = "Hi";
> ```
> I suspect the element doesn't exists yet.
> Can you suggest safe patterns and how to verify the fix?
> 
