package io.github.andoryu07.badhq.widget;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public class WidgetMathTest {

    private static final long[] MILESTONES = { WidgetMath.HOUR, WidgetMath.DAY, 3 * WidgetMath.DAY };

    @Test
    public void elapsedNeverGoesNegative() {
        assertEquals(0, WidgetMath.elapsed(2000, 1000));
        assertEquals(500, WidgetMath.elapsed(1000, 1500));
    }

    @Test
    public void levelCountsReachedMilestones() {
        assertEquals(0, WidgetMath.level(0, MILESTONES));
        assertEquals(1, WidgetMath.level(WidgetMath.HOUR, MILESTONES));
        assertEquals(2, WidgetMath.level(2 * WidgetMath.DAY, MILESTONES));
        assertEquals(3, WidgetMath.level(30 * WidgetMath.DAY, MILESTONES));
    }

    @Test
    public void progressRunsBetweenTwoMilestones() {
        assertEquals(0.5f, WidgetMath.progress(WidgetMath.HOUR / 2, MILESTONES), 0.001f);
        assertEquals(0f, WidgetMath.progress(WidgetMath.DAY, MILESTONES), 0.001f);
        assertEquals(0.5f, WidgetMath.progress(2 * WidgetMath.DAY, MILESTONES), 0.001f);
        assertEquals(1f, WidgetMath.progress(9 * WidgetMath.DAY, MILESTONES), 0.001f);
    }

    @Test
    public void refreshesOnNewDayAndNewMilestone() {
        // 23h 59m in: the day (and here the milestone) turns over in a minute.
        long almostDay = WidgetMath.DAY - WidgetMath.MINUTE;
        assertEquals(almostDay + WidgetMath.MINUTE, WidgetMath.nextRefresh(0, almostDay, MILESTONES));
        // 55 minutes in: first milestone in 5 minutes.
        long almostHour = 55 * WidgetMath.MINUTE;
        assertEquals(WidgetMath.HOUR, WidgetMath.nextRefresh(0, almostHour, MILESTONES));
        // Nothing coming up soon: capped at the normal bar update.
        assertEquals(WidgetMath.MAX_REFRESH, WidgetMath.nextRefresh(0, 0, MILESTONES));
    }
}
