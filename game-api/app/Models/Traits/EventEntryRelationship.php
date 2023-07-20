<?php

namespace App\Models\Traits;

use App\Models\EventEntry;
use App\Models\TeamMember;

/**
 * Class TaskRelationship.
 */
trait EventEntryRelationship
{

    public function teamMembers()
    {
        return $this->hasMany(TeamMember::class, ['team_name', 'team_name'],['event_id', 'event_id']);
    }

}
