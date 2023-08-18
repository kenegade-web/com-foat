@extends('backend.layouts.app')

@section('title', __('Report Options'))

@section('breadcrumb-links')
    @include('backend.company.includes.breadcrumb-links')
@endsection

@section('content')
    <x-backend.card>
        <x-slot name="header">
           <h3 class="float-left font-2xl font-weight-normal mb-0"> @lang('Reports') </h3>
        </x-slot>

        {{-- @if ($logged_in_user->hasAllAccess() || $logged_in_user->isFocusAdmin())
            <x-slot name="headerActions">
                <x-utils.link
                    icon="c-icon cil-plus"
                    class="card-header-action"
                    :href="route('admin.company.create')"
                    :text="__('Create Organization')"
                />
            </x-slot>
        @endif --}}

        <x-slot name="body">
            <div class="w-100 d-flex flex-wrap no-gutters">
                <div class="col-md-3 card card-accent-success mx-2">
                    <div class="bg-tumblr card-header">
                        <h5 class="mb-0 card-title">
                            <small class="d-block">General</small>
                            <span>Sponsorships</span>
                        </h5>
                    </div>
                    <div class="card-body">
                        <p class="card-text">Download a report of all current sponsorships.</p>
                        <a href="{{route('admin.reports.create-report', ['type'=>'sponsorships'])}}" class="btn btn-block btn-dark cil-arrow-thick-from-top">&nbsp;Get Report</a>
                    </div>
                </div>
                <div class="col-md-3 card card-accent-dark mx-2">
                    <div class="bg-github card-header">
                         <h5 class="mb-0 card-title">
                            <small class="d-block">People</small>
                            <span>Registered Attendees</span>
                        </h5>
                    </div>
                    <div class="card-body">
                        <p class="card-text">Download a report of all registered attendees.</p>
                        <a href="{{route('admin.reports.create-report', ['type'=>'attendees'])}}" class="btn btn-block btn-dark cil-arrow-thick-from-top">&nbsp;Get Report</a>
                    </div>
                </div>
                <div class="col-md-3 card card-accent-warning mx-2">
                    <div class="bg-gradient-danger card-header">
                        <h5 class="mb-0 card-title">
                            <small class="d-block">Task Item</small>
                            <span>Booth Placement</span>
                        </h5>
                    </div>
                    <div class="card-body">
                        <p class="card-text">Download a report of all booth placement requests.</p>
                        <a href="{{route('admin.reports.create-report', ['type'=>'taskItem', 'taskId'=>1111])}}" class="btn btn-block btn-dark cil-arrow-thick-from-top">&nbsp;Get Report</a>
                    </div>
                </div>
                <div class="col-md-3 card card-accent-success mx-2">
                    <div class="bg-gradient-success card-header">
                        <h5 class="mb-0 card-title">
                            <small class="d-block">Financial</small>
                            <span>Expense Report</span>
                        </h5>
                    </div>
                    <div class="card-body">
                        <p class="card-text">Download a report of all expenses.</p>
                        <a href="{{route('admin.reports.create-report', ['type'=>'expenses'])}}" class="btn btn-block btn-dark cil-arrow-thick-from-top">&nbsp;Get Report</a>
                    </div>
                </div>
                <div class="col-md-3 card card-accent-primary mx-2">
                    <div class="bg-gradient-primary card-header">
                        <h5 class="mb-0 card-title">
                            <small class="d-block">Add Ons</small>
                            <span>Availability Report</span>
                        </h5>
                    </div>
                    <div class="card-body">
                        <p class="card-text">Download a report of Add On availability.</p>
                        <a href="{{route('admin.reports.create-report', ['type'=>'addOns'])}}" class="btn btn-block btn-dark cil-arrow-thick-from-top">&nbsp;Get Report</a>
                    </div>
                </div>
            </div>

        </x-slot>
    </x-backend.card>
@endsection
