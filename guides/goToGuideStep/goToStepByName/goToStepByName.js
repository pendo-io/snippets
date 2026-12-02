// Go to a step by name, not by position.
// Put this on a "routing" step. The first branch whose condition is true decides which
// step the guide goes to next; step names keep working when steps are added or reordered.
(function (step, guide) {
    // Branches are checked in order. Each one names the step to go to and a condition.
    const branches = [
        { step: 'Billing tour', when: function () { return window.location.pathname.indexOf('/billing') === 0; } },
        { step: 'Reports tour', when: function () { return !!document.querySelector('#reports-nav'); } }
    ];

    // Where to go when no branch matches: a step name, or '' to advance to the next step.
    const fallbackStep = '';

    // Optional: step IDs by name, for steps without a name in Pendo (see the README).
    // A name listed here is used before any name stored on the step itself.
    const stepIdsByName = {
        // 'Billing tour': 'aBcD1234EfGh5678',
        // 'Reports tour': 'iJkL9012MnOp3456'
    };

    if (!step || !guide || pendo.designerEnabled) return;

    function normalize(name) {
        return String(name || '').trim().toLowerCase();
    }

    // Returns the ID of the step with this name (the first, if several share it), or null
    function findStepId(name) {
        const wanted = normalize(name);

        // Names in stepIdsByName are matched the same way as step names, and only names
        // actually listed there count (not built-in object properties like "constructor")
        const listedName = Object.keys(stepIdsByName).find(function (key) {
            return normalize(key) === wanted;
        });
        if (listedName && stepIdsByName[listedName]) return stepIdsByName[listedName];

        const matches = (guide.steps || []).filter(function (s) {
            return normalize(s.name) === wanted;
        });
        if (matches.length > 1) {
            pendo.log('Go to step by name: more than one step is named "' + name + '"; using the first');
        }
        return matches.length ? matches[0].id : null;
    }

    function conditionIsTrue(branch) {
        try {
            return !!branch.when();
        } catch (error) {
            // Conditions can throw anything, including null or undefined, not just Error objects
            const reason = error && error.message ? error.message : String(error);
            pendo.log('Go to step by name: the condition for "' + branch.step + '" failed: ' + reason);
            return false;
        }
    }

    const branch = branches.find(conditionIsTrue);
    const targetName = branch ? branch.step : fallbackStep;

    if (!targetName) {
        pendo.onGuideAdvanced();
        return;
    }

    const targetId = findStepId(targetName);
    if (!targetId) {
        pendo.log('Go to step by name: no step named "' + targetName + '" in this guide; advancing to the next step instead');
        pendo.onGuideAdvanced();
        return;
    }
    if (targetId === step.id) {
        pendo.log('Go to step by name: "' + targetName + '" is this routing step; advancing to the next step instead');
        pendo.onGuideAdvanced();
        return;
    }

    pendo.goToStep({ destinationStepId: targetId });
})(step, guide);
